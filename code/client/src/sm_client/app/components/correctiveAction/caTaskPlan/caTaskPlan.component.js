'use strict';
import template from './caTaskPlan.html-modified.js';
import controller from './caTaskPlan.controller';

let caTaskPlanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTaskPlanComponent;
