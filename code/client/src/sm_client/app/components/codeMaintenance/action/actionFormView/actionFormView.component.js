// LINT_TAG E12FF28E55DA188BF1598D077ADDBC63938DC4EC8AF3F3E0D2F90C2035E560B8
'use strict';
import template from './actionFormView.html-modified.js';
import controller from './actionFormView.controller';

let actionFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default actionFormViewComponent;
