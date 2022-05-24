// LINT_TAG F39AF01C08597A54C023AB81F22E8B410DB7501C48E4BCB48D22693927BD26BF
'use strict';
import template from './tmSurveyFollowUpFreqList.html-modified.js';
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

