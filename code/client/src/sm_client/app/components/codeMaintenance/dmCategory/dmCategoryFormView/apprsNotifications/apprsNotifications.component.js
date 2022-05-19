// LINT_TAG 86881F7226DEBBF37C4909992FD5516F31022F1A223CAB7BA3A150CC57ECB6B1
'use strict';
import template from './apprsNotifications.html-modified.js';
import controller from './apprsNotifications.controller';

let apprsNotificationsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default apprsNotificationsComponent;
