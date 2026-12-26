/* Table selection on the Docker pages of openmediavault-docker-compose. */
(function () {
    'use strict';

    function active() {
        return (location.pathname + location.hash).indexOf('/services/docker') !== -1;
    }

    function click(row, modifiers) {
        var cell = row.querySelector('.datatable-body-cell:last-child');
        if (cell) {
            cell.dispatchEvent(new MouseEvent('click', Object.assign({ bubbles: true }, modifiers)));
        }
    }

    document.addEventListener('mousedown', function (e) {
        if (!active() || !(e.shiftKey || e.ctrlKey || e.metaKey) || !e.target.closest) {
            return;
        }
        var cell = e.target.closest('.ngx-datatable .datatable-body-cell');
        if (cell) {
            e.preventDefault();
            window.getSelection().removeAllRanges();
            cell.focus({ preventScroll: true });
        }
    }, true);

    document.addEventListener('keydown', function (e) {
        var all = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.code === 'KeyA';
        var none = e.key === 'Escape';
        if (!active() || !(all || none)) {
            return;
        }
        
        if (e.target.closest && e.target.closest('input, textarea, [contenteditable="true"], .cm-editor, .CodeMirror')) {
            return;
        }
        if (document.querySelector('.cdk-overlay-container mat-dialog-container, .cdk-overlay-container .mat-mdc-menu-panel')) {
            return;
        }
        var table = Array.prototype.find.call(
            document.querySelectorAll('.ngx-datatable.multi-selection, .ngx-datatable.multi-click-selection'),
            function (t) {
                return t.offsetParent !== null && getComputedStyle(t).visibility !== 'hidden';
            });
        if (!table) {
            return;
        }
        var rows = table.querySelectorAll('.datatable-body-row');
        if (all) {
            e.preventDefault();
            if (rows.length) {
                click(rows[0], {});
                if (rows.length > 1) {
                    click(rows[rows.length - 1], { shiftKey: true });
                }
            }
        } else {
            table.querySelectorAll('.datatable-body-row.active').forEach(function (row) {
                click(row, { ctrlKey: true, metaKey: true });
            });
        }
    }, true);
})();
