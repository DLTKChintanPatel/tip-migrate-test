// LINT_TAG 6A2696F99042C080DEEA2FB586DB351A563DEC1ED69BD8A6EFB7349486C51D13
'use strict';
import template from './riMaintenance.html-modified.js';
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
