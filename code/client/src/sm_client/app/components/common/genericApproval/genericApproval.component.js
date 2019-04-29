// LINT_TAG DB3EDB7C1F689F59052078FDA54CA0D075D8C3F9F7B2E913017D6F0F7A5AF7FC
'use strict';
import template from './gaApprovals.html!text';
import controller from './gaApprovals.controller';

let gaApprovalsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default gaApprovalsComponent;