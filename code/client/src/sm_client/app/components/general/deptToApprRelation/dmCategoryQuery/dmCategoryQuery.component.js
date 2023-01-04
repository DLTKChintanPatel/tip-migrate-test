// LINT_TAG 2E84074E6A53B664ECA56BF6D6BAF34E3A716F7AFB92FEEDB231FEE259949EA1
'use strict';
import template from './dmCategoryQuery.html-modified.js';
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
