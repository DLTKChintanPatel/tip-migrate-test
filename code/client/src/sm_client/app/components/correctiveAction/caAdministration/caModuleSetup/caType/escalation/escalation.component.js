// LINT_TAG 7D74CCA3A3A5D53690046E587A8E902774522CA49E0374B1689F0B4C2449AEF6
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