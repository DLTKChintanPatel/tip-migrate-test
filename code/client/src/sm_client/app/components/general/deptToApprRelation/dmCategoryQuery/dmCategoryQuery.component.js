// LINT_TAG BD0A46B89C65376FFD1184432F6B321B0113312F86EE42D2CBFA9C764D210466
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
