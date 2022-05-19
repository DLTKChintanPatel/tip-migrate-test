// LINT_TAG 86CE1E8B159A620585E6A98D4D235CD5D6F2E669BEDE95D11924905E44EED979

'use strict';

import template from './ncReportsAging.html-modified.js';
import controller from './ncReportsAging.controller';

let ncReportsAgingComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsAgingComponent;