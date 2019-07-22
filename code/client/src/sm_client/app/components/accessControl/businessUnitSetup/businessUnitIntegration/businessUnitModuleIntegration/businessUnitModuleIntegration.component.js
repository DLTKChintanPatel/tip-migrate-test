// LINT_TAG 5E1C36C4E2F75BB6E2F4DB09D8D3AC74D7BE821006B5AD7D74281450E6078A92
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