'use strict';

import template from './mdManufacturingPlan.html!text';
import controller from './mdManufacturingPlan.controller';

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