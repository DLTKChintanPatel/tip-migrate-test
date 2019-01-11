// LINT_TAG 6AC8A6CA7B6264FC3B40D34052E041FA13972A7EBCE10D83A23418F006A30E42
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
