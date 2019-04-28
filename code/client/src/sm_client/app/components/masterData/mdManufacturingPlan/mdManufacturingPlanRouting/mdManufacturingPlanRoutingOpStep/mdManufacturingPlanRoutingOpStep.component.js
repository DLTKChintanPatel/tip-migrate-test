'use strict';
import template from './mdManufacturingPlanRoutingOpStep.html!text';
import controller from './mdManufacturingPlanRoutingOpStep.controller';

let mdManufacturingPlanRoutingOpStepComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanRoutingOpStepComponent;