// LINT_TAG A56C1419C13E188BAABC961FD602626165778CA66631BA8A8885444C4FF69E88
'use strict';
import template from './correctiveActionCodeQuery.html!text';
import controller from './correctiveActionCodeQuery.controller';

let correctiveActionCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default correctiveActionCodeQueryComponent;
