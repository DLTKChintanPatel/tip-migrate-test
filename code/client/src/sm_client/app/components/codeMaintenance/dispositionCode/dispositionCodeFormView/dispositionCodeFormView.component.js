// LINT_TAG A001252BF860A8D98CF6EF0A598D10AB15C7B80B86AA4F84606E30623ADD02C0
'use strict';
import template from './dispositionCodeFormView.html!text';
import controller from './dispositionCodeFormView.controller';

let dispositionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dispositionCodeFormViewComponent;
