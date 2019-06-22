// LINT_TAG 7E90C2E2E1BC16C6F574B32101006F730269415701CE41801FCC74A0E662BCAF
'use strict';
import template from './caRiskAssessmentLevelList.html!text';
import controller from './caRiskAssessmentLevelList.controller';

let riskAssessmentLevelListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riskAssessmentLevelListComponent;
