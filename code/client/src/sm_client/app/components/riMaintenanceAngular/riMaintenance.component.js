// LINT_TAG 48E57BA3ECF7958C5C66FDB01D0A0B2C7202A81F218DFFA803F857C5CCE0697F
'use strict';
import template from './riMaintenance.html-modified.js';
import controller from './riMaintenanceState.controller';

let riMaintenanceComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default riMaintenanceComponent;
