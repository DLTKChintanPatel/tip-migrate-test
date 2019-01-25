// LINT_TAG 61AF2C1D692947FBAD076014D223D81DDE0611402282FB5A7518AC9F7396851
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