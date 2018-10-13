// LINT_TAG F3639EE9FED118F651722006608DDD76D4CE858C0ECF26A8ACD4369CD927AC79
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