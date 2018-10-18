// LINT_TAG 82D0CA877538DDC83E2A786713062D15F0E09F2CB46C6FA9A0839DAEB73E196C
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