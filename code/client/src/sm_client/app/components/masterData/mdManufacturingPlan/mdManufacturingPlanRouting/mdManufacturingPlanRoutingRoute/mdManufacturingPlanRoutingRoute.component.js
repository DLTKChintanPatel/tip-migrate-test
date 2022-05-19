'use strict';
import template from './mdManufacturingPlanRoutingRoute.html-modified.js';
import controller from './mdManufacturingPlanRoutingRoute.controller';

let mdManufacturingPlanRoutingRouteComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdManufacturingPlanRoutingRouteComponent;