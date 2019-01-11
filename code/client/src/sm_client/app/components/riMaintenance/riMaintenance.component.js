// LINT_TAG B580744AACDEDF7761DE5266246C9CD0F4C7C378745A062C79FCCE0A87D621BA
'use strict';
import template from './riMaintenance.html!text';
import controller from './riMaintenanceState.controller';

let riMaintenanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceComponent;
