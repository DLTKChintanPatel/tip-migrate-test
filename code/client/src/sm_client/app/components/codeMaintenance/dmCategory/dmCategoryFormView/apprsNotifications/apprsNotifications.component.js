// LINT_TAG 34585EA4F421FA8F34767C1C1401DB19603182D974D656057F6C7FDDC1CDCCF2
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
