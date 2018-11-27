// LINT_TAG F64A8CCE2E4A7EBFE83CA92D3EF89F876733D5B4CEC34421C04C18D1B2CB907F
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
