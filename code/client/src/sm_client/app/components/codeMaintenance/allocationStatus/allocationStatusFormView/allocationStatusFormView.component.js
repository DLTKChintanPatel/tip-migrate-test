// LINT_TAG 61FD62830A77D6BB497EF5B404E921F1695FC13B9E74E45B2328B8C4604B352A
'use strict';
import template from './allocationStatusFormView.html-modified.js';
import controller from './allocationStatusFormView.controller';

let allocationStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default allocationStatusFormViewComponent;
