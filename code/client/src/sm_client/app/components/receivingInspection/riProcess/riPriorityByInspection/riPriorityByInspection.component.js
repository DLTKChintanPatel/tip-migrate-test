// LINT_TAG CCECC21F218D37B430C9849C59E6B5FA67AA7707BBC761DF5A1F96D46DD7A556
'use strict';
import template from './riPriorityByInspection.html-modified.js';
import controller from './riPriorityByInspectionState.controller';

let riPriorityByInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riPriorityByInspectionComponent;
