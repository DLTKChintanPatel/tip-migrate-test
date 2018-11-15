// LINT_TAG 594CF6F4BDE82389F4A0F20ED4600B9A2E3EC57EE7FDF0AB5D0F92C833F92C54
'use strict';
import template from './dmCategoryList.html!text';
import controller from './dmCategoryList.controller';

let dmCategoryListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryListComponent;
