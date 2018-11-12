// LINT_TAG 38557781D1F9713D8CDF3BE0B9641BAB7CA959279CD04995DC4B5E149D90F607
'use strict';
import template from './dmCategoryFormView.html!text';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryFormViewComponent;
