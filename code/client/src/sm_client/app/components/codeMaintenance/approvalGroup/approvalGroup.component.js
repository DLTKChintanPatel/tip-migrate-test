// LINT_TAG DD3384135B81FDAEFC35CC7F1E0293B63CA1B0F387FC94D14B988549F322C4CC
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