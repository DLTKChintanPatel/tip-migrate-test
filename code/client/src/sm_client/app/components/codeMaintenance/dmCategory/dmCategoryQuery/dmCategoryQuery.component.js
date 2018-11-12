// LINT_TAG 57169B50ED4CC0AD3B5475B300474EDE9E066AEA5258376C007A2952A593AD76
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
