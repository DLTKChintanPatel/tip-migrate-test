// LINT_TAG 67C45D2AFD51C8401D70A1918C95E35C3CFCC2B25FE3EA3B6AE3FE43D48BB82F
'use strict';
import template from './deptToApprRelation.html!text';
import controller from './deptToApprRelationState.controller';

let deptToApprRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default deptToApprRelationComponent;