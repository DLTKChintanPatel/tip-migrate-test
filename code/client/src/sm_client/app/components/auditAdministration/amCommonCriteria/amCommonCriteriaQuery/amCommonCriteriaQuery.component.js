// LINT_TAG 2ACD85C1C38F3DDBD10A955BC57B49541E628758C93905590A0D0C2C5BA3964C
'use strict';
import template from './amCommonCriteriaQuery.html-modified.js';
import controller from './amCommonCriteriaQuery.controller';

let amCommonCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amCommonCriteriaQueryComponent;
