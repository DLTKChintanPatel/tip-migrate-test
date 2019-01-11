// LINT_TAG 6EF37BEFF102F8311A568B468DA6B748B194E83C61A1AE5D13840AC1140FD7B1
'use strict';

import template from './riMaintenanceClauseCode.html!text';
import controller from './riMaintenanceClauseCode.controller';

let riMaintenanceClauseCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintenanceClauseCodeComponent;
