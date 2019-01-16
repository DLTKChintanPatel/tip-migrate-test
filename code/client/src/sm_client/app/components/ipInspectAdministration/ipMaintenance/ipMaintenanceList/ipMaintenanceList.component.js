// LINT_TAG B80DB9227A8F836266A3909F1E32C837356FB1AA6EEB357F2F5F995FD79A7AD2
'use strict';
import template from './ipMaintenanceList.html!text';
import controller from './ipMaintenanceList.controller';

let ipMaintenanceListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipMaintenanceListComponent;
