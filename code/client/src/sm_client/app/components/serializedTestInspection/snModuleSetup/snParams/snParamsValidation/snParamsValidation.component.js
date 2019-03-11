// LINT_TAG 3A388166900F9FCECBECFC7524155EC51BF293327C2BFA2572E8256FBDA39949
'use strict';
import template from './snParamsValidation.html!text';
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
