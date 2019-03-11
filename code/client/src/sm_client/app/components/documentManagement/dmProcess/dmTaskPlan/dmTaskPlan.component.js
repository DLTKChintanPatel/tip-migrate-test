// LINT_TAG 2EEC53702F780DED24924AAE4B7EC0BD8E455F41710C43E07F8C7709893BD348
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
