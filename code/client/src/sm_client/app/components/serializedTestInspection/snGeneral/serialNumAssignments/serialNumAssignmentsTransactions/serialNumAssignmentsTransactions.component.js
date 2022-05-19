// LINT_TAG 809870D9912E2A06BC2CB561E0280D7CF78597CA58200A4191BDA5118FF4704F
'use strict';

import template from './serialNumAssignmentsTransactions.html-modified.js';
import controller from './serialNumAssignmentsTransactions.controller';

let serialNumAssignmentsTransactionsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default serialNumAssignmentsTransactionsComponent;
