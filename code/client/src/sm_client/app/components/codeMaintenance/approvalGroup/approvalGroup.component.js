// LINT_TAG 18924A9185779A37222AEA46E7CDF1F579A06CBC9C2D80C4E2688345436BF7C4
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