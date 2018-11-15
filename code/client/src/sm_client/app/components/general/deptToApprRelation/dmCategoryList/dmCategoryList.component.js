// LINT_TAG 617276F1C9EC36CBB6E8A83C5F5AF08B061CDFD9ADDE50AB5520297C1B5C227C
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
