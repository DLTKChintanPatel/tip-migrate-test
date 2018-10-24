// LINT_TAG 53B265C94C7362B38F20D732F68416AAFBDADD7894719F8C8B6C189B62DE9B1C
'use strict';
import template from './approvalGroup.html!text';
import controller from './approvalGroupState.controller';

let approvalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupComponent;