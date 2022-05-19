// LINT_TAG F1161B9D3F7D0F537136052BDB088F33BCAFB2A35D2962A0BBAE36FF714204AE
'use strict';

import template from './caReportsHistory.html-modified.js';
import controller from './caReportsHistory.controller';

let caReportsHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default caReportsHistoryComponent;
