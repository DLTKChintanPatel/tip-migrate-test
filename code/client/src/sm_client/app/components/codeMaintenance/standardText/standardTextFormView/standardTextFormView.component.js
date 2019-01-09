// LINT_TAG BFAA4BAB07864A42EB5334A835A0A3DB6197445C57F5C8CAB5C8B33A12566BD8
'use strict';
import template from './standardTextFormView.html!text';
import controller from './standardTextFormView.controller';

let standardTextFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextFormViewComponent;
