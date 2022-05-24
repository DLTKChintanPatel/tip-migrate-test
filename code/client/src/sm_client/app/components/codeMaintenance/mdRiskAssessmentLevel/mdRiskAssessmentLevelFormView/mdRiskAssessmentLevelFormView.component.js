// LINT_TAG 9904E8E0AF1F44A4875309C74327275BC2D3DF76227BA6A52212EF55ECCD9504
'use strict';
import template from './mdRiskAssessmentLevelFormView.html-modified.js';
import controller from './mdRiskAssessmentLevelFormView.controller';

let riskAssessmentLevelFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riskAssessmentLevelFormViewComponent;
