// LINT_TAG 796A23B6BACCC746BDE26E917FCDB2A70CA15EA6FF8D2524F38582F9EA683911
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
