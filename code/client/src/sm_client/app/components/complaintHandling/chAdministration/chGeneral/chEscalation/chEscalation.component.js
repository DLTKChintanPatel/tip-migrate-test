// LINT_TAG CC1BD98AFC9DAC1345A07E6BA4F362F0FD114D58EE303D8B5F7B7582E09F0FFF
'use strict';
import template from './chEscalation.html-modified.js';
import controller from './chEscalationState.controller';

let chEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chEscalationComponent;