// LINT_TAG 9E80CF49DE9754A7441822EE320D87FA032687C7F12051E8BFC820EF9518FC58
'use strict';
import template from './standardTextFormView.html-modified.js';
import controller from './standardTextFormView.controller';

let standardTextFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextFormViewComponent;
