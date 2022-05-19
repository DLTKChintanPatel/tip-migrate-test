'use strict';
import template from './caDiscrepancy.html-modified.js';
import controller from './caDiscrepancy.controller';

let caDiscrepancyComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caDiscrepancyComponent;