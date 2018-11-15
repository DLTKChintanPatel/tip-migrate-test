// LINT_TAG B3E093E575F32936DB00F51A95909C77BE49BD79C4AE48A7B8545CAA0CE8081C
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
