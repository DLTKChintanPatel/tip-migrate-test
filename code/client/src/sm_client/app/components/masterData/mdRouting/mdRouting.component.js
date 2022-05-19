'use strict';
import template from './mdRouting.html-modified.js';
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