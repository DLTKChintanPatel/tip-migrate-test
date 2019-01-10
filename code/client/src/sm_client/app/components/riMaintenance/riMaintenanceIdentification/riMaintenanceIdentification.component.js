// LINT_TAG 955DD068CA6204BC31F3E27F72CB9AC8C671D2A91F20C0205AA7B7D6B252A4CD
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
