'use strict';

import template from './offlineAudit.html-modified.js';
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