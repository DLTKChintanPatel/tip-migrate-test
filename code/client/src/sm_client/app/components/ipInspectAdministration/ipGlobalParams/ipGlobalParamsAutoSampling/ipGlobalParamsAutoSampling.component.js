// LINT_TAG D6F1FD44D3F3D6C7FB7ACCCCE53C6178F86D6487827E467F0D7F351F569599C2
'use strict';
import template from './ipGlobalParamsAutoSampling.html!text';
import controller from './ipGlobalParamsAutoSampling.controller';

let ipGlobalParamsAutoSamplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipGlobalParamsAutoSamplingComponent;
