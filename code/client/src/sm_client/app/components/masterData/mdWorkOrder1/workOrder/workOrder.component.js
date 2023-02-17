'use strict';
import template from './workOrder.html-modified.js';
import controller from './workOrder.controller';

let workOrderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default workOrderComponent;
