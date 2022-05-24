'use strict';
import template from './specificCriteriaReview.html-modified.js';
import controller from './specificCriteriaReview.controller';

let specificCriteriaReviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default specificCriteriaReviewComponent;