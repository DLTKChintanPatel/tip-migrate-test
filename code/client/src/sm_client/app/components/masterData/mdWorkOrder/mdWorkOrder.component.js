'use strict';
import template from './mdWorkOrder.html-modified.js';
import controller from './mdWorkOrder.controller';

let mdWorkOrderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdWorkOrderComponent;
