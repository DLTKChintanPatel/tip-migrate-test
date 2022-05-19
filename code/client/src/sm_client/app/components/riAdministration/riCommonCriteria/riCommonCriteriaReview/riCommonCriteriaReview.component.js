// LINT_TAG 7DC2F81BE5385FB59F7A8F19860974385F872346C302689B0792EA1CBA5C3B3D
'use strict';
import template from './riCommonCriteriaReview.html-modified.js';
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