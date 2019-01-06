// LINT_TAG 843C996A5F35B9EF41F861403F3AC83C853E527E2B99E61FD1D14A81647B98D6
'use strict';
import template from './tmSurveyFollowUpFreqList.html!text';
import controller from './tmSurveyFollowUpFreqList.controller';

let tmSurveyFollowUpFreqListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSurveyFollowUpFreqListComponent;

