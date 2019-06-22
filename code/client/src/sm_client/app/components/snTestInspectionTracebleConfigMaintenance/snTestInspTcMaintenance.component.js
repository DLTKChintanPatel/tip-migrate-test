'use strict';
import template from './snTestInspTcMaintenance.html!text';
import controller from './snTestInspTcMaintenanceState.controller';

let snTestInspTcMaintenanceComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snTestInspTcMaintenanceComponent;