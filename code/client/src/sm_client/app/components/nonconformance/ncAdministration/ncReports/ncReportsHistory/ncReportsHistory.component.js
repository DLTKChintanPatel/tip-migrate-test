// LINT_TAG 3AC54ACC912761CB820953972557ECB23A025B69AE1C2F70AF7D72324353A7C5

'use strict';

import template from './ncReportsHistory.html!text';
import controller from './ncReportsHistory.controller';

let ncReportsHistoryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncReportsHistoryComponent;