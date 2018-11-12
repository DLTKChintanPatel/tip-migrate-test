// LINT_TAG 4FD35A3D4B72059A2175A4E94DA9F3E3E38B7813B2B16632DB93E21E57E150C8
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