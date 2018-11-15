// LINT_TAG 1FE6F0A391618ED6F9D851B8664C4CE743B47EF7B55A5D9CE5D4F903EB8DCFED
'use strict';
import template from './validation.html!text';
import controller from './validation.controller';

let validationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default validationComponent;
