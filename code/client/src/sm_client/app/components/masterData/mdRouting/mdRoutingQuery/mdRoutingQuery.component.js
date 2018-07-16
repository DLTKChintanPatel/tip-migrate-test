'use strict';
import template from './mdRoutingQuery.html!text';
import controller from './mdRoutingQuery.controller';

let mdRoutingQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdRoutingQueryComponent;