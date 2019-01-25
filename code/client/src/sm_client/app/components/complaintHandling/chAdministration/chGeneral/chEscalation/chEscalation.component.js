// LINT_TAG 7911CBF46439A6F52B032DE6C0CAC35AE5E998CBAB58860F3841B513D5694D9D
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