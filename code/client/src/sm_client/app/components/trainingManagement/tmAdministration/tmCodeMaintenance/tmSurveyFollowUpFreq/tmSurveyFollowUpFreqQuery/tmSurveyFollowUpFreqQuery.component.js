// LINT_TAG 84DB7C823FCC921C1EDAB1187B9CD7C7A4E2D73E32B2F8840935524E4E8094D0
'use strict';
import template from './tmSurveyFollowUpFreqQuery.html!text';
import controller from './tmSurveyFollowUpFreqQuery.controller';

let tmSurveyFollowUpFreqQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSurveyFollowUpFreqQueryComponent;
