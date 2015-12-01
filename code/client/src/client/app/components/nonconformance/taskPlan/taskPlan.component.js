'use strict';
import '/styles/devExTheme.css!';
import template from './taskPlan.html!text';
import controller from './taskPlan.controller';
import './taskPlan.css!';

let taskPlanComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskPlanComponent;
