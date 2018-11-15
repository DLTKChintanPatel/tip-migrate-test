// LINT_TAG FC2D2CA86618E72FAF7353EFDDEDDCE4608011F53CE102B60DC8962D5D000180
'use strict';
import template from './caTypeRelApprovalGroup.html!text';
import controller from './caTypeRelApprovalGroup.controller';

let caTypeRelApprovalGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelApprovalGroupComponent;