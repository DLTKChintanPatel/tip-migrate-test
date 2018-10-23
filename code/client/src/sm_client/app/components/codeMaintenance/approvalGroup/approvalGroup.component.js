// LINT_TAG CA1AD8A690EA35A242E283D0491A6F2E137EA0792F6B3AC7077B909CC29FC2B4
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