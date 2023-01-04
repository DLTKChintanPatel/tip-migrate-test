// LINT_TAG 125C6ECF66B2C454B8282CE813A26296D9A180555985CE35F8748E994AFC6B6
'use strict';
import template from './riMaintenanceTraceableCodes.html-modified.js';
import controller from './riMaintenanceTraceableCodes.controller';

let riMaintenanceTraceableCodesComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceTraceableCodesComponent;
