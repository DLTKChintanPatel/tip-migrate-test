// LINT_TAG E896E981023AED07DD663DCF6BDD9BF39831D25107C742A7E4110D5BAFF15F9B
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