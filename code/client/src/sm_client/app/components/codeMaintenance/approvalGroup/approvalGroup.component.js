// LINT_TAG 9CBDA9C8BC8975D0CF2196D69AC9E204747D6E2D1D30F0B292B111EDAF67D888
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