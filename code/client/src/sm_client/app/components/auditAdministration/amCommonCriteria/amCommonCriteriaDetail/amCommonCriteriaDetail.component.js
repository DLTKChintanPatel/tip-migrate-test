// LINT_TAG 7B70F4798C13E82CC4EA9B9EA25CD47DAFC1324E05023FFE02BE9AB98686FE1
'use strict';
import template from './amCommonCriteriaDetail.html-modified.js';
import controller from './amCommonCriteriaDetail.controller';

let amCommonCriteriaDetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaDetailComponent;
