// LINT_TAG 4193700BB949ABC4FC6330251E67171450CC2332F847CCC0E6FB30CBA75A2297
'use strict';

import template from './cmActionHistory.html-modified.js';
import controller from './cmActionHistory.controller';

let cmActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmActionHistoryComponent;