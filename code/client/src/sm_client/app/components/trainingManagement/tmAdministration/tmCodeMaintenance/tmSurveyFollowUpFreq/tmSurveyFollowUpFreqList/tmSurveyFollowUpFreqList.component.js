// LINT_TAG 6E66CF50096DC93D8402AB3A2BF8B2CCEEDA182962BF1AACBDA55572CD161AC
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

