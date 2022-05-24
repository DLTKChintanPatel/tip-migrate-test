// LINT_TAG 95CC611FF0F9A074047FA4D05809D5848A2850BC78733B28A67CAAA6C3F5581D
'use strict';
import template from './riSpecificCriteriaReview.html-modified.js';
import controller from './riSpecificCriteriaReview.controller';

let riSpecificCriteriaReviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSpecificCriteriaReviewComponent;