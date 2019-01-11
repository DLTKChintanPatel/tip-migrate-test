// LINT_TAG 10533162D4A3D5C2B786E767A58620F9CB9D92E541999485A3C2BA5028C219B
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
