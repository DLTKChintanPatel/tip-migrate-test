// LINT_TAG DBF35BE145B573FBBEE6F259501C3BFF2FB6EAA7A57BBEE35643FA60F6867223
'use strict';
import template from './apprsNotifications.html!text';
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
