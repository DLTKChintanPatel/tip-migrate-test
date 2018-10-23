// LINT_TAG 3BB3B42E3E89817E5BC1844372DFE5CA41860A5BF7C1EE07086B708536B6BAE8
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
