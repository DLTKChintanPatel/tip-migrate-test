// LINT_TAG C3ECF5FDDA6D04F52885922F6A4FCC93D8D9BB6E9D1855A619895895DF7D7191
'use strict';
import template from './rskTypeRelApprovalGroup.html-modified.js';
import controller from './rskTypeRelApprovalGroup.controller';

let rskTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeRelApprovalGroupComponent;