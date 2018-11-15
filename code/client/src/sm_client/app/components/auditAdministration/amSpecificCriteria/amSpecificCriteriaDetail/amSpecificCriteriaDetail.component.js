// LINT_TAG D593B1F2DD9C79E6512FB61C391869E7B158CD232700FBF21B52CE89F7666C99
'use strict';
import template from './amSpecificCriteriaDetail.html!text';
import controller from './amSpecificCriteriaDetail.controller';

let amSpecificCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaDetailComponent;
