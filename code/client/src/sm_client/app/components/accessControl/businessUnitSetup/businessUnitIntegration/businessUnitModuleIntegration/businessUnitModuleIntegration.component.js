// LINT_TAG 678ACA358B306D71599EB43E6082F7576F8332C34D25E4AF7853B1164BB927CE
'use strict';
import template from './businessUnitModuleIntegration.html!text';
import controller from './businessUnitModuleIntegration.controller';

let businessUnitModuleIntegrationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitModuleIntegrationComponent;