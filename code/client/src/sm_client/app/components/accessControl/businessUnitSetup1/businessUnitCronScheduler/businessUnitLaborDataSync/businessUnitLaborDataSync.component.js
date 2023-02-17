// LINT_TAG 68CF584B203BC832273A395B1B918C6A389C0535F5FD442DFF8903E6A29EF766
'use strict';
import template from './businessUnitLaborDataSync.html-modified.js';
import controller from './businessUnitLaborDataSyncState.controller';

let businessUnitLaborDataSyncComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitLaborDataSyncComponent;