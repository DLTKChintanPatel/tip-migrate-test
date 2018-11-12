// LINT_TAG 241F459BC74F8E9E5B75F75311CA1703498F0DCAF88FCCE08EB66ED61A1BCB9A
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