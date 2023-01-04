'use strict';
import template from './amTypeValidation.html-modified.js';
import controller from './amTypeValidation.controller';

let amTypeValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeValidationComponent;