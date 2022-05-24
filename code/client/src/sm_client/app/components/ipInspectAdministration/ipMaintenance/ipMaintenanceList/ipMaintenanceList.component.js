// LINT_TAG 85E200759BC0BDBFA8064D565C103AC0865BB13D86CB08355C9AF769B2F8F83C
'use strict';
import template from './ipMaintenanceList.html-modified.js';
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
