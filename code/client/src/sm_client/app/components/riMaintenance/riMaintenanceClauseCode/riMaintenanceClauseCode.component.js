// LINT_TAG A9C55932E5D40446147605528243E0482D6585929919A06EF283B7A92F3760A8
'use strict';

import template from './riMaintenanceClauseCode.html-modified.js';
import controller from './riMaintenanceClauseCode.controller';

let riMaintenanceClauseCodeComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riMaintenanceClauseCodeComponent;
