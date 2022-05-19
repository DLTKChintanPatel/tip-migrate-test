// LINT_TAG AE34C73F67700441CF9D7F3E5B5FCEF68095BB7273493A247C0DBD802BFF79E1
'use strict';
import template from './mdRiskAssessmentLevel.html-modified.js';
import controller from './mdRiskAssessmentLevelState.controller';

let riskAssessmentLevelComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riskAssessmentLevelComponent;
