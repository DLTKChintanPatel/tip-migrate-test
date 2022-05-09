'use strict';
import template from './ncTaskPlan.html';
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
