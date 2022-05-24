// LINT_TAG 159BDA53037353B7F687C9FAF9DF09835AEB9B5B6FCE4B108C003B95CC4021D
'use strict';
import template from './approvalGroupFormView.html-modified.js';
import controller from './approvalGroupFormView.controller';

let approvalGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupFormViewComponent;
