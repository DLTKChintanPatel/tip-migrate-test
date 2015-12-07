'use strict';
import '/styles/devExTheme.css!';
import template from './ncTaskPlan.html!text';
import controller from './ncTaskPlan.controller';
import './ncTaskPlan.css!';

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
