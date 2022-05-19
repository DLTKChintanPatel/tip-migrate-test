// LINT_TAG 9BDD47CAE058F4C1656E5D44DAE4092EB600B1306202E254A5982D6A7729ACC1
'use strict';

import template from './globalProductParametersHistory.html-modified.js';
import controller from './globalProductParametersHistory.controller';

let globalProductParametersHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default globalProductParametersHistoryComponent;