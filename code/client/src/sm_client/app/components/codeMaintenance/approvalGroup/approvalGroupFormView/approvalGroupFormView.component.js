// LINT_TAG C1C0A0A4F248B86D047106868A9A068FE733897714C5D16FE1BB84BBFEEE3FC2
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
