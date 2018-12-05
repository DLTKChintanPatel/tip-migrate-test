// LINT_TAG D6F1FD44D3F3D6C7FB7ACCCCE53C6178F86D6487827E467F0D7F351F569599C2
'use strict';
import template from './ipGlobalParamsActivation.html!text';
import controller from './ipGlobalParamsActivation.controller';

let ipGlobalParamsActivationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsActivationComponent;
