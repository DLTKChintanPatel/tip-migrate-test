// LINT_TAG A5400EA794BAFB16EDE0F1E5ACC2747C967B72779038DE2200C080497F32C759
'use strict';
import template from './tmEscalation.html!text';
import controller from './tmEscalationState.controller';

let tmEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmEscalationComponent;