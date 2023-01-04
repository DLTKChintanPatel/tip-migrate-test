// LINT_TAG 38527A7C0F4827653F423672A8A2F39CD58AF005A26EC24FFA8020C076E38716
'use strict';

import template from './mdManufacturingPlanRouting.html-modified.js';
import controller from './mdManufacturingPlanRoutingState.controller';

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