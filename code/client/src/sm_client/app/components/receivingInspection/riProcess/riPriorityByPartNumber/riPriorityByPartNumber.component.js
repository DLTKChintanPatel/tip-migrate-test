// LINT_TAG 789EF7DA07D020709AD3EEBC96493CCAF91FDA864091582AF2BE57E3C0C70F73
'use strict';
import template from './riPriorityByPartNumber.html!text';
import controller from './riPriorityByPartNumberState.controller';

let riPriorityByPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByPartNumberComponent;