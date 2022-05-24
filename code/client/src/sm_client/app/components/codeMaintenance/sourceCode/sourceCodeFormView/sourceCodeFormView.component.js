// LINT_TAG 4E7BDF913D432864BAE9825A72F919391A575F4F2BDE6FB150D67D2975313B4C
'use strict';
import template from './sourceCodeFormView.html-modified.js';
import controller from './sourceCodeFormView.controller';

let sourceCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeFormViewComponent;
