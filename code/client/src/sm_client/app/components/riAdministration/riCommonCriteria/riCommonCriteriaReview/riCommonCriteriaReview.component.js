'use strict';
import template from './riCommonCriteriaReview.html!text';
import controller from './riCommonCriteriaReview.controller';

let riCommonCriteriaReviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaReviewComponent;