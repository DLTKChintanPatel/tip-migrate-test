// LINT_TAG B43DCA8EE0399E79FBFFC1FB059B4C9519EF31C6EAF0E26C009E02D1D97FC16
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
