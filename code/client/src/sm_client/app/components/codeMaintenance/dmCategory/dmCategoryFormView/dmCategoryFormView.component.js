// LINT_TAG 4FD15EC4487B76EDB0C59F3247149D8E9D2A37B5E7768136CB6B81AFBB6BB9F6
'use strict';
import template from './dmCategoryFormView.html!text';
import controller from './dmCategoryFormView.controller';

let dmCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmCategoryFormViewComponent;
