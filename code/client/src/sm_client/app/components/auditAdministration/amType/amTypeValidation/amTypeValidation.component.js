'use strict';
import template from './amTypeValidation.html!text';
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