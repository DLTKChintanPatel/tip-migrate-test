'use strict';

import template from './mdManufacturingPlanRouting.html!text';
import controller from './mdManufacturingPlanRouting.controller';

let mdManufacturingPlanRoutingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanRoutingComponent;