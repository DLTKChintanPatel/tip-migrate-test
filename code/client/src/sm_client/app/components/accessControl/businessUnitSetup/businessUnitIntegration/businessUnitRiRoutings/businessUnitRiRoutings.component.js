// LINT_TAG 8F97D49DA6A2AEF2928A80315F2E6BDA12F8535826A52F5003A6D0B1E70AFD88
'use strict';
import template from './businessUnitRiRoutings.html!text';
import controller from './businessUnitRiRoutingsState.controller';

let businessUnitRiRoutingsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitRiRoutingsComponent;
