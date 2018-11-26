// LINT_TAG 5DDF9C579A9D09AC4EC4A4687BFD455EB72D40452569BD4B6B78C3C60EAA7AFB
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
