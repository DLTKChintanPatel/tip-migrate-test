// LINT_TAG FF1CF0250E9F2645CF1D2CA4A0E943A14C9A85A50D785A932D1AD6B8FD6AE781
'use strict';
import template from './sourceCodeQuery.html-modified.js';
import controller from './sourceCodeQuery.controller';

let sourceCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeQueryComponent;
