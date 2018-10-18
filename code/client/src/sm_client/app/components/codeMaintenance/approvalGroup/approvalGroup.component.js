// LINT_TAG A899EC68F56EF003E2E3DA15734AFC87C488EF409180FA4E8AC54BD2E5A91E94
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