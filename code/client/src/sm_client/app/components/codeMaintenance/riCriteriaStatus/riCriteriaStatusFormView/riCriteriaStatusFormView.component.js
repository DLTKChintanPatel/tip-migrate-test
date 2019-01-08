// LINT_TAG 7E14C26E60A7C7F796E64FD58969B2EC607C4B6EC21EBA57C31BEC6F8AEC5876
'use strict';
import template from './riCriteriaStatusFormView.html!text';
import controller from './riCriteriaStatusFormView.controller';

let riCriteriaStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusFormViewComponent;
