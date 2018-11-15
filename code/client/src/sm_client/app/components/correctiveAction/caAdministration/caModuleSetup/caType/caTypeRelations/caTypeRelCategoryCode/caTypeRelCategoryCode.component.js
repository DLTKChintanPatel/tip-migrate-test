// LINT_TAG DE65F2E2F645A415A7C194CAEDB154511EBA3C680E2FD0652F18C9451B2E9032
'use strict';
import template from './caTypeRelCategoryCode.html!text';
import controller from './caTypeRelCategoryCode.controller';

let caTypeRelCategoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelCategoryCodeComponent;