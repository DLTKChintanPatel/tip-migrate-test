'use strict';
import template from './bidCalculator.html!text';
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