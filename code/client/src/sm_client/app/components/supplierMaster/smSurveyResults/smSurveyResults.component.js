'use strict';
import template from './smSurveyResults.html-modified.js';
import controller from './smSurveyResults.controller';

let smSurveyResultsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smSurveyResultsComponent;
