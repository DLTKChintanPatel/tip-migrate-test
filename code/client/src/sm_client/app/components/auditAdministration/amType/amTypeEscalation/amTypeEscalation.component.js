// LINT_TAG D8B568DAAA17FBF2E151698684A27C4BD58CBA41A4AEB7B123D1713B59926FCF
'use strict';
import template from './amTypeEscalation.html!text';
import controller from './amTypeEscalation.controller';

let amTypeEscalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeEscalationComponent;
