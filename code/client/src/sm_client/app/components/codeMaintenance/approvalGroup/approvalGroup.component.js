// LINT_TAG 743FABF30BDAEA4420D85F5B2F3C83E2271543BFA030012E5E66EE3ECF75EC1C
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