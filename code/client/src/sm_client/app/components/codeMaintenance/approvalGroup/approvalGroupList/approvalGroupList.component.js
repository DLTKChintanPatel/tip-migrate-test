// LINT_TAG 1B8CB534A080370DFC4AAFBF48E8E8A989E4A787CF5F66F5EF14F7CB0EDBF76C
'use strict';
import template from './approvalGroupList.html!text';
import controller from './approvalGroupList.controller';

let approvalGroupListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupListComponent;
