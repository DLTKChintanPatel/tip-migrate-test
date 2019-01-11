// LINT_TAG 1F5A55A41EE92CBCF0C5AE0E6589FE3A0B756FBE31D1BCA252C2E480CC5B16A2
'use strict';
import template from './riMaintenanceList.html!text';
import controller from './riMaintenanceList.controller';

let riMaintenanceListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceListComponent;
