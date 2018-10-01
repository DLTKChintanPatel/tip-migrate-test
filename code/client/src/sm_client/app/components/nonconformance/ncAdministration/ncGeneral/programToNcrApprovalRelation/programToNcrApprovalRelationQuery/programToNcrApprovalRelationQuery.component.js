// LINT_TAG 26B45EAA47C286C449040600CE2E005BD4F2AF27629E58EAFFAE52D4447E40DF
'use strict';

import template from './programToNcrApprovalRelationQuery.html!text';
import controller from './programToNcrApprovalRelationQuery.controller';

let programToNcrApprovalRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationQueryComponent;