// LINT_TAG C5474AB8CFE3FD67CCDFDC4F5C20226553EA9EC31A511652586C44C3081926C4
'use strict';
import template from './designAuthorityFormView.html-modified.js';
import controller from './designAuthorityFormView.controller';

let designAuthorityFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default designAuthorityFormViewComponent;
