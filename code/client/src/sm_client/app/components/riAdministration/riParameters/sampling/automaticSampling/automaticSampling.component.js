// LINT_TAG CD4634650106937B226E93433F1480C1E40D3F10EAF70EA6D3B80B1F7282081A
'use strict';
import template from './automaticSampling.html-modified.js';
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
