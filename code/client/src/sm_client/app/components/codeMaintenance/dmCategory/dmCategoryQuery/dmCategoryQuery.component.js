// LINT_TAG 8207C805FE28C4FDBD607C60504D1DA833D80F674AE0D510F9D8113F45A5ED6E
'use strict';
import template from './dmCategoryQuery.html!text';
import controller from './dmCategoryQuery.controller';

let dmCategoryQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryQueryComponent;
