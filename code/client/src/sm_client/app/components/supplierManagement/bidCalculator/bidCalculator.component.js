'use strict';
import template from './bidCalculator.html-modified.js';
import controller from './bidCalculator.controller';

let bidCalculatorComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default bidCalculatorComponent;