// LINT_TAG D147A0A2F109F744FFE7D25B65840F570CA31E8A8197D41D4632EEFA4DC83295
'use strict';
import template from './ipTypeParamsValidation.html-modified.js';
import controller from './ipTypeParamsValidation.controller';

let ipTypeParamsValidationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipTypeParamsValidationComponent;
