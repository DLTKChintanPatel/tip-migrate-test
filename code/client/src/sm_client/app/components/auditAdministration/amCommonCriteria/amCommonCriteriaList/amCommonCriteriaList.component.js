// LINT_TAG CA10046952D52EED6D61A655C9C54D0214D6F3AD47A52A38CA225C364FF60421
'use strict';
import template from './amCommonCriteriaList.html-modified.js';
import controller from './amCommonCriteriaList.controller';

let amCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaListComponent;
