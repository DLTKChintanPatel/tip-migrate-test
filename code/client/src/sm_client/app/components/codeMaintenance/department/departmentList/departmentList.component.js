// LINT_TAG 3A924B8B681B6B6034B4E5F1B17BD9DA6CF5A408440C41A33137A59AE2F66F28
'use strict';
import template from './departmentList.html-modified.js';
import controller from './departmentList.controller';

let departmentListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default departmentListComponent;
