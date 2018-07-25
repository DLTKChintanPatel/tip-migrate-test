'use strict';
import template from './ipCommonCriteriaReviewApproval.html!text';
import controller from './ipCommonCriteriaReviewApproval.controller';

let ipCommonCriteriaReviewApprovalComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipCommonCriteriaReviewApprovalComponent;
