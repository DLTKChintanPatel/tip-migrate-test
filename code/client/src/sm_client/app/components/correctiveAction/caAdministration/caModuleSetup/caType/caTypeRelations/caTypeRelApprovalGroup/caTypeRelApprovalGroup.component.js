// LINT_TAG 2900B90DF2266529728658E5A8F473F7148C90CADDCB79B4AFF9AD4F8D942507
'use strict';
import template from './caTypeRelApprovalGroup.html!text';
import controller from './caTypeRelApprovalGroup.controller';

let caTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelApprovalGroupComponent;