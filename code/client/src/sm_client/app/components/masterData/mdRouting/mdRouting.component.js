'use strict';
import template from './mdRouting.html!text';
import controller from './mdRouting.controller';

let mdRoutingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdRoutingComponent;