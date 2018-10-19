// LINT_TAG DF34D9ECB0BB3C3533298F9D9FAC3D193B1B6F62E12CCE9F77B2124A2A3D960B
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
