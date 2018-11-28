// LINT_TAG 6A051E89D8B5BDFC35AE981F5040625FD2F9F26E85B36955C52DAFA16374450B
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