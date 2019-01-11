// LINT_TAG 259B6A1AB39C2AEDE24ACC1BD2A309770F676B62734430C48B4EF7C7097D4048
'use strict';
import template from './riMaintenanceIdentification.html!text';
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
