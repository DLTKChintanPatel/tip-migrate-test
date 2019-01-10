// LINT_TAG F0A7B4745C4906ABE3C4E76F4C38CB277F92E8493F3BD94548654000F068121D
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
