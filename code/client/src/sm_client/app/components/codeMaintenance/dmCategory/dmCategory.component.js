// LINT_TAG 2DCCD978343596EEEE586B2573C5CFDD705940556B7AB54F232E15CE3B4E4DAF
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