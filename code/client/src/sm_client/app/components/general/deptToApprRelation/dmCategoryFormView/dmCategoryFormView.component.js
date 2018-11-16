// LINT_TAG 3E5359F58F15377BE5B775C27CBCF8A80C3B51CFF876111F1ACAB17F60223CB5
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
