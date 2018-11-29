// LINT_TAG 3718DE8BF8FFAE6E130207959FAF4F9D762D9261E7B6E4D3B23ADBC3BF1DC7E4
'use strict';
import template from './riMaintainLocByInspection.html!text';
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
