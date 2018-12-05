// LINT_TAG D6F1FD44D3F3D6C7FB7ACCCCE53C6178F86D6487827E467F0D7F351F569599C2
'use strict';
import template from './ipGlobalParamsValidation.html!text';
import controller from './ipGlobalParamsValidation.controller';

let ipGlobalParamsValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsValidationComponent;
