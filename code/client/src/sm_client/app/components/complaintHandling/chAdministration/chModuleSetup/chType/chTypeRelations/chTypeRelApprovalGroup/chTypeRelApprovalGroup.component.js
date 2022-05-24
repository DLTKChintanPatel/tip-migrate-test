// LINT_TAG 31C430AD4896E9DC12FEE58255C30AE74D80763AEA8EB2B974270A1097C76770
'use strict';
import template from './chTypeRelApprovalGroup.html-modified.js';
import controller from './chTypeRelApprovalGroup.controller';

let chTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default chTypeRelApprovalGroupComponent;