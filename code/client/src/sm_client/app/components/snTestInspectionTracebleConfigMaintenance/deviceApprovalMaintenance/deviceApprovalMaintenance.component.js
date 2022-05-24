'use strict';
import template from './deviceApprovalMaintenance.html-modified.js';
import controller from './deviceApprovalMaintenance.controller';

let deviceApprovalMaintenanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default deviceApprovalMaintenanceComponent;
