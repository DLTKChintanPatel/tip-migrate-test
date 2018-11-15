// LINT_TAG 9396E3402AB8DAE052B9436543FB350443CCA61BC0CEE0871C160A698285C6BF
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