// LINT_TAG 111B823516BD23E58C7EE5ED4F1A4616C2A66E34D9B00190D2B560DDAB36BC18
'use strict';
import template from './automaticSampling.html!text';
import controller from './automaticSampling.controller';

let automaticSamplingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default automaticSamplingComponent;
