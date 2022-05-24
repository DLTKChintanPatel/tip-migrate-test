// LINT_TAG A355CC2FD17447E976826B0F0FE7F6009F93E9E2A9CF8E21602756CD99DCF97B
'use strict';
import template from './snParamsValidation.html-modified.js';
import controller from './snParamsValidation.controller';

let snParamsValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsValidationComponent;
