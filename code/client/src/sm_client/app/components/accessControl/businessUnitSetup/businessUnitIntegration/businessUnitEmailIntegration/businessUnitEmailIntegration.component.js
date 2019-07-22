// LINT_TAG 9BE9C2D632B631C5BECD45BAF15DC8006341A5E04EFDB9404B990AF2C247456F
'use strict';
import template from './businessUnitEmailIntegration.html!text';
import controller from './businessUnitEmailIntegration.controller';

let businessUnitEmailIntegrationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitEmailIntegrationComponent;