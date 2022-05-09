'use strict';
import template from './mdRoutingRoute.html';
import controller from './mdRoutingRoute.controller';

let mdRoutingRouteComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdRoutingRouteComponent;