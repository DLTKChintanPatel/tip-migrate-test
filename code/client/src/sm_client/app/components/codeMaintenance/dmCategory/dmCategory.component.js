// LINT_TAG 264A3FFC98AAED1B6BEC37DDDCBC7FAECD7B527F2F84D2096897AA9B85E0353
'use strict';
import template from './dmCategory.html!text';
import controller from './dmCategoryState.controller';

let dmCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryComponent;