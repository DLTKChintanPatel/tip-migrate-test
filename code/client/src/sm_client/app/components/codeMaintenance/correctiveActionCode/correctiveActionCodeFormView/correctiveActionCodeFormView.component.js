// LINT_TAG 456307F0F6F71CF2A472A1B05602F094A750313399C1A01E41EEFFD7F38C165
'use strict';
import template from './correctiveActionCodeFormView.html!text';
import controller from './correctiveActionCodeFormView.controller';

let correctiveActionCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeFormViewComponent;
