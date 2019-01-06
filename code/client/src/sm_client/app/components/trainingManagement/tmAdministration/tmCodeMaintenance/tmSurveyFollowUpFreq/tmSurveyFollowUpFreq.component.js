// LINT_TAG A6F5F9F82754881DF3B89BB14860EA9F378E9D21F0D2CDE597946886483C4FCA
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