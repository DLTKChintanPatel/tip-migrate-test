// LINT_TAG 33ABEE34525604579D0D3CEB03A257F712E7DCD8328AC97EC27905A590E5F869
'use strict';
import template from './amSpecificCriteriaQuery.html-modified.js';
import controller from './amSpecificCriteriaQuery.controller';

let amSpecificCriteriaQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaQueryComponent;
