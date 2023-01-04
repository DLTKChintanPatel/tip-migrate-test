// LINT_TAG 8966CD1D4BD88024E1667021EC07974CAB83FA3999F07942AEF5D9D0E0FFC0FB
'use strict';
import template from './riMaintenanceIdentification.html-modified.js';
import controller from './riMaintenanceIdentification.controller';

let riMaintenanceIdentificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceIdentificationComponent;
