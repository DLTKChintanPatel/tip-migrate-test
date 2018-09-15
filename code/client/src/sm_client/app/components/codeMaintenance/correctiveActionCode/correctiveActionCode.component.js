// LINT_TAG 74E066A92FF6611257329DFBDBEFC5CCD0796236675BE693E1F5DA41E903F72B
'use strict';
import template from './correctiveActionCode.html!text';
import controller from './correctiveActionCode.controller';

let correctiveActionCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeComponent;