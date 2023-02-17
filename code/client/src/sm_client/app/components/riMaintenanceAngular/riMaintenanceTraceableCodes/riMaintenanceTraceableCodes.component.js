// LINT_TAG CD65AF3F1BF5B080CBA7998F12707F6A7B1F26327A1199A87434C3E6060E650B
'use strict';
import template from './riMaintenanceTraceableCodes.html-modified.js';
import controller from './riMaintenanceTraceableCodes.controller';

let riMaintenanceTraceableCodesComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riMaintenanceTraceableCodesComponent;
