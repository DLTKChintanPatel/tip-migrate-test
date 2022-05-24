// LINT_TAG B7515807494A525B0E62DD9651DF3C5476145B5D88D75BDEF60D77779D0A7CF6
'use strict';
import template from './tmSurveyFollowUpFreq.html-modified.js';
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