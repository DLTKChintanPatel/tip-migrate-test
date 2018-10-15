// LINT_TAG 1A62EDD52EF8BBE6703C0CEBDD96A2236F4BE562361B83BBB8A9AF9665D0B787
'use strict';
import template from './businessUnitIntegration.html!text';
import controller from './businessUnitIntegration.controller';

let businessUnitIntegrationComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default businessUnitIntegrationComponent;