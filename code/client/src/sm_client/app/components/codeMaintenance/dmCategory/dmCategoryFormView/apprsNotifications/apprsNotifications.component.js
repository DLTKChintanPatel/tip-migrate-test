// LINT_TAG 8942767EF747903B5B3D8272B01177445ED9A131928AD84DFAD5112ECBE96391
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
