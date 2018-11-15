// LINT_TAG A456BB4658A9E0B953735E60790A35C5027EFDFAC394087DEE73174B9844C071
'use strict';
import template from './escalation.html!text';
import controller from './escalation.controller';

let escalationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default escalationComponent;