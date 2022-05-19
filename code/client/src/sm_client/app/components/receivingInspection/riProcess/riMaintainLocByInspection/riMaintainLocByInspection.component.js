// LINT_TAG B0A01F38C63CC610137231FAC432F9AF62956785E7823E90B9BE815AF8ADCF66
'use strict';
import template from './riMaintainLocByInspection.html-modified.js';
import controller from './riMaintainLocByInspectionState.controller';

let riMaintainLocByInspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMaintainLocByInspectionComponent;
