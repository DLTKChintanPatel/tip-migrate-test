// LINT_TAG 4667E587A9D74C1D6A7FCF81E77FDF3FD31E7661851DAAE9B3ADD3541054F270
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