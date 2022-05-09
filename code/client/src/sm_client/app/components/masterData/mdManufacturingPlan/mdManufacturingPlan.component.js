'use strict';

import template from './mdManufacturingPlan.html';
import controller from './mdManufacturingPlanState.controller';

let mdManufacturingPlanComponent = function() {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default mdManufacturingPlanComponent;