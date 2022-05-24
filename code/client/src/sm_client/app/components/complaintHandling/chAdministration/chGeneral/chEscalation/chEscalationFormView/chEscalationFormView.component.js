// LINT_TAG D6E10A152F4D705B1E035E80166E6A77C50DCCEC3EB4D453ACC699763AB51F22
'use strict';
import template from './chEscalationFormView.html-modified.js';
import controller from './chEscalationFormView.controller';

let chEscalationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationFormViewComponent;
