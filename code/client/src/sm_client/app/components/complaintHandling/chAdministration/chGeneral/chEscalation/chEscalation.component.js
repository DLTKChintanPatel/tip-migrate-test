// LINT_TAG CA01AC80EA0DAC2F8703EC32EBE28B0922DEDBD0F71D77B35877B5E8A4F30E99
'use strict';
import template from './chEscalation.html!text';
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