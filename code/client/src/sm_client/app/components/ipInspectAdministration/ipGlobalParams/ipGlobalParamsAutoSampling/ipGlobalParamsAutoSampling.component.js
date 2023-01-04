// LINT_TAG 93349809174729A7F7682E1C94261DBBD7A4F382CC22A700BE05B502FAB64997
'use strict';
import template from './ipGlobalParamsAutoSampling.html-modified.js';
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
