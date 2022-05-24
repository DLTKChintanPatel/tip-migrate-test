// LINT_TAG F57F4C7E1CDCA25301D5B501334BA4B30B8B0369DFE5DAB3F65967E9724A9C84
'use strict';
import template from './procedureToCommonRelationReview.html-modified.js';
import controller from './procedureToCommonRelationReview.controller';

let procedureToCommonRelationReviewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default procedureToCommonRelationReviewComponent;
