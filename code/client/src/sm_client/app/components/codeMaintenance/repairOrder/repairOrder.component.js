'use strict';
import template from './repairOrder.html!text';
import controller from './repairOrder.controller';

let repairOrderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default repairOrderComponent;