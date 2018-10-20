// LINT_TAG 600450235A7583A3E1E46B2136E19C7897E2972F71BF4BC3D52BAA103C50E964
'use strict';
import template from './approvalGroupFormView.html!text';
import controller from './approvalGroupFormView.controller';

let approvalGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default approvalGroupFormViewComponent;
