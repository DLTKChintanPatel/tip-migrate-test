// LINT_TAG 22D56D5AB719E8094F24DD77E0B2A12AA85FCBA9C0370EA63661C5B4122D224
'use strict';
import template from './dmTaskPlan.html!text';
import controller from './dmTaskPlan.controller';

let dmTaskPlanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmTaskPlanComponent;
