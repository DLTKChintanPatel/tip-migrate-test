// LINT_TAG 8EB9E145E68BC108E3E57F11E50489697D0F81BF4191BC31F8E59B45674C85E2
'use strict';
import template from './amSpecificCriteriaDetail.html-modified.js';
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
