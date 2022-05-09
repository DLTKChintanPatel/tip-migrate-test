'use strict';
import template from './tmSetupValidation.html';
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
