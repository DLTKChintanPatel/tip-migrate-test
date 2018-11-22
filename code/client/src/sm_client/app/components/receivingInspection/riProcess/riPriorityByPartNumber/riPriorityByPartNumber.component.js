// LINT_TAG CCB1E1EDBFC2E855D1B367CBE400E466833C04610167627B9E73082B8670DD44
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