'use strict';

import template from './mdManufacturingPlanSpecificInstructions.html!text';
import controller from './mdManufacturingPlanSpecificInstructions.controller';

let mdManufacturingPlanSpecificInstructionsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanSpecificInstructionsComponent;