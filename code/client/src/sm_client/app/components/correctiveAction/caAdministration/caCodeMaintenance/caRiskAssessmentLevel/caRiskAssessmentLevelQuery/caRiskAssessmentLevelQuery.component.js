// LINT_TAG 7261A540E3E57D80CD54CBB39C21BE417996C43E7242C126F902D4DB5366F02B
'use strict';
import template from './caRiskAssessmentLevelQuery.html!text';
import controller from './caRiskAssessmentLevelQuery.controller';

let riskAssessmentLevelQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riskAssessmentLevelQueryComponent;
