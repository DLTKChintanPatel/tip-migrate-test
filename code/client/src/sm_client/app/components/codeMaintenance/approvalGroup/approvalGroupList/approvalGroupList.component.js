// LINT_TAG 6A4FD03FE357140B61433281EB392FEA8B7C18E9AE52B185BF6E1AEA79AA60AC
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
