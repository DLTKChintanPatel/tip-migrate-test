// LINT_TAG DEA070AEF1A3EE6762571A7D958FC00E466E5E26125DEFE1502BC0251AE2C010
'use strict';
import template from './ncTaskPlan.html!text';
import controller from './ncTaskPlan.controller';

let ncTaskPlanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncTaskPlanComponent;
