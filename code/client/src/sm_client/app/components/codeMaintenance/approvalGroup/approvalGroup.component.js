// LINT_TAG 5CDE9D3B95411D9951B1A81B3A469C3AC3851975848CCD1FDA568B459E76EB82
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