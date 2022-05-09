'use strict';
import template from './specificCriteriaReview.html';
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