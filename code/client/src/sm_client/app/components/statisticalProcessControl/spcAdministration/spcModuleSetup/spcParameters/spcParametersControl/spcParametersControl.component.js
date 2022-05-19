// LINT_TAG 98CB13040DDCE7C87ECF8D1CE75C7CC856B093BA8BE5FE9AFC2FE41062D62ABE
'use strict';
import template from './spcParametersControl.html-modified.js';
import controller from './spcParametersControl.controller';

let spcParametersControlComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default spcParametersControlComponent;
