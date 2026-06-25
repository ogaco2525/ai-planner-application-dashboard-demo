const SHEET_NAME = '応募管理';
const SPREADSHEET_ID = '';

function doGet(e) {
  try {
    return output_({
      ok: true,
      updatedAt: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy/MM/dd HH:mm'),
      rows: getRows_()
    }, e);
  } catch (error) {
    return output_({
      ok: false,
      error: error.message
    }, e);
  }
}

function getRows_() {
  const spreadsheet = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error(`${SHEET_NAME}タブが見つかりません。`);

  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  const headers = values[0].map(value => String(value).trim());
  const index = headers.reduce((acc, name, i) => {
    if (name) acc[name] = i;
    return acc;
  }, {});

  return values.slice(1).map((row, i) => {
    const title = text_(row, index, '案件名');
    return {
      no: number_(row, index, 'No.') || i + 1,
      title,
      channel: text_(row, index, '応募経路') || 'クラウドソーシング',
      category: text_(row, index, 'カテゴリ'),
      status: text_(row, index, 'ステータス') || '応募済み',
      actions: number_(row, index, 'アプローチ数') || 1,
      revenue: number_(row, index, '報酬額'),
      memo: text_(row, index, '案件化メモ') || text_(row, index, 'その他/感想')
    };
  }).filter(row => row.title);
}

function text_(row, index, name) {
  const i = index[name];
  if (i === undefined) return '';
  return String(row[i] || '').trim();
}

function number_(row, index, name) {
  const i = index[name];
  if (i === undefined) return 0;
  if (typeof row[i] === 'number') return row[i];
  return Number(String(row[i] || '').replace(/[^\d.-]/g, '')) || 0;
}

function output_(payload, e) {
  const json = JSON.stringify(payload);
  const callback = e && e.parameter && e.parameter.callback;
  if (callback && /^[\w.$]+$/.test(callback)) {
    return ContentService
      .createTextOutput(`${callback}(${json});`)
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
