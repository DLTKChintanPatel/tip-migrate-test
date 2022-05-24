'use strict';
import template from './tmSetupValidation.html-modified.js';
import controller from './tmSetupValidation.controller';

let tmSetupValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSetupValidationComponent;
