// LINT_TAG 35BCD999B4CF6BAB5015491E549EAB1AB569467287C747582C81D432AC1B2B90
'use strict';

import template from './apqActionHistory.html!text';
import controller from './apqActionHistory.controller';

let apqActionHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqActionHistoryComponent;