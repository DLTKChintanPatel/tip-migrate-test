// LINT_TAG 58FB3CAC262C22375B75BB9A07156A7BB3F0C7190AF5AC4C3D1A8059E8BAFE35
'use strict';
import template from './complaintHandling.html-modified.js';
import controller from './complaintHandlingState.controller';

let complaintHandlingComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default complaintHandlingComponent;