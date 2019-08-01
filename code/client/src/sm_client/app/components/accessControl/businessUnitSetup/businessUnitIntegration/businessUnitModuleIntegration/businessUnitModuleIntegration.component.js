// LINT_TAG 815B6E6CFF585CC0E9A11FA07B13E060640850A60EC71EBDC00BC34C47CE856D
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