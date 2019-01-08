// LINT_TAG C7269ECC9819B0528DC833D0C695BBEFB6B3BF9DC6CB5E669BC45984326CE09F
'use strict';
import template from './tmSurveyFollowUpFreq.html!text';
import controller from './tmSurveyFollowUpFreq.controller';

let tmSurveyFollowUpFreqComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSurveyFollowUpFreqComponent;