// LINT_TAG 7E4A7965B8AA6F98A7B2C4BA162269F9260E296B84A843694E9F9D11D04DB972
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
