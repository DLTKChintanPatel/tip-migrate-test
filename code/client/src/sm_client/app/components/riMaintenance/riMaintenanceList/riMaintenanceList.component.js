// LINT_TAG 745E253AFEAD71C304DAF2B766DD66DF69661FCAA603347540E770F6A20B354C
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
