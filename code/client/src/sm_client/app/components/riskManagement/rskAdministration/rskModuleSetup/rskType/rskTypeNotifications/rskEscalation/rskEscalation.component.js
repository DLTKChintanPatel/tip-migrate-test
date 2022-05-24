// LINT_TAG 29D95DEDCACC301E1BCEC2CB119421D68B4AAFA99B2DBE32A0C15FD0A01411F2
'use strict';
import template from './rskescalation.html-modified.js';
import controller from './rskescalation.controller';

let rskEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskEscalationComponent;