// LINT_TAG C3A10CC525E955DFC2ECA756DC5A60D5EA4C96E20F8F556C3CD808AF4F747358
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