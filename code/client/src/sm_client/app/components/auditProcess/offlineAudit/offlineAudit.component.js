'use strict';

import template from './offlineAudit.html!text';
import controller from './offlineAudit.controller';

let offlineAuditComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default offlineAuditComponent;