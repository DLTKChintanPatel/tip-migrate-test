// LINT_TAG 30563742B53365A69F2F9F633C204304039C143EB4937D9276782A25D554B453
'use strict';

import template from './rskActionHistory.html-modified.js';
import controller from './rskActionHistory.controller';

let rskActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default rskActionHistoryComponent;