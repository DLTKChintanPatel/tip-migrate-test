// LINT_TAG 423790F0839281301DE2A22D37BB9FED56199F7A7BE69C71A7C4319706A3205B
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
