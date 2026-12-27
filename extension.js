// Blackout Monochrome: highlight only TODO-like markers inside comments.
// Everything else in the comment keeps the theme's subdued gray styling.
const COMMENT_MARKER = /(?:\/\/|\/\*+|<!--|#|--|^\s*\*|^\s*;)[ \t]*(TODO|FIXME|BUG|HACK)\b/gi;
const ALLOWED = new Set(['Blackout Monochrome']);
const MAX_LINES = 25000;
const MAX_DECORATIONS = 750;

// Pure helper, also used by the packaged tests. Positions use UTF-16 JS offsets.
function findCommentMarkers(line) {
  const matches = [];
  COMMENT_MARKER.lastIndex = 0;
  let match;
  while ((match = COMMENT_MARKER.exec(line)) !== null) {
    const start = match.index + match[0].length - match[1].length;
    matches.push({ start, end: start + match[1].length, marker: match[1] });
  }
  return matches;
}

function activate(context) {
  const vscode = require('vscode');
  const todoStyle = vscode.window.createTextEditorDecorationType({
    color: '#DCDCDC', fontWeight: 'bold', fontStyle: 'normal',
    rangeBehavior: vscode.DecorationRangeBehavior.ClosedClosed
  });
  const shebangStyle = vscode.window.createTextEditorDecorationType({
    color: '#FFFFFF', fontWeight: 'bold', fontStyle: 'normal',
    rangeBehavior: vscode.DecorationRangeBehavior.ClosedClosed
  });
  context.subscriptions.push(todoStyle, shebangStyle);
  let timer;

  function enabled() {
    return ALLOWED.has(vscode.workspace.getConfiguration('workbench').get('colorTheme'));
  }
  function apply(editor) {
    if (!editor) return;
    const document = editor.document;
    const cfg = vscode.workspace.getConfiguration('blackoutMonochrome');
    const todoRanges = [], shebangRanges = [];
    if (enabled() && !document.isClosed && document.lineCount <= MAX_LINES) {
      if (cfg.get('highlightShebang', true) && document.lineCount) {
        const first = document.lineAt(0);
        if (first.text.startsWith('#!')) shebangRanges.push(first.range);
      }
      if (cfg.get('highlightTODO', true)) {
        for (let n = 0; n < document.lineCount && todoRanges.length < MAX_DECORATIONS; n++) {
          const line = document.lineAt(n);
          for (const match of findCommentMarkers(line.text)) {
            if (todoRanges.length >= MAX_DECORATIONS) break;
            todoRanges.push(new vscode.Range(n, match.start, n, match.end));
          }
        }
      }
    }
    editor.setDecorations(todoStyle, todoRanges);
    editor.setDecorations(shebangStyle, shebangRanges);
  }
  function refresh() { for (const editor of vscode.window.visibleTextEditors) apply(editor); }
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(refresh, 90);
  }
  context.subscriptions.push(
    vscode.window.onDidChangeVisibleTextEditors(schedule),
    vscode.window.onDidChangeActiveTextEditor(schedule),
    vscode.workspace.onDidChangeTextDocument(event => {
      if (vscode.window.visibleTextEditors.some(ed => ed.document === event.document)) schedule();
    }),
    vscode.workspace.onDidChangeConfiguration(event => {
      if (event.affectsConfiguration('workbench.colorTheme') || event.affectsConfiguration('blackoutMonochrome')) schedule();
    }),
    vscode.window.onDidChangeActiveColorTheme(schedule),
    {dispose: () => clearTimeout(timer)}
  );
  schedule();
}
exports.activate = activate;
exports.deactivate = () => {};
exports.findCommentMarkers = findCommentMarkers;
