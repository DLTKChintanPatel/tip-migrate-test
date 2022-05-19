// LINT_TAG A6BAD98935A1F6EC4A7DE6A7761FE5FE85EF8B234E07637F8658596EB5A6E02F
'use strict';
import template from './riMaintenanceList.html-modified.js';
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
