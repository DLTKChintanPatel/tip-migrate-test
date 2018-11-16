// LINT_TAG F91535124516B867563E29E305C8DDD303B1747BB6E433AA93FA07068D5D8B8C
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