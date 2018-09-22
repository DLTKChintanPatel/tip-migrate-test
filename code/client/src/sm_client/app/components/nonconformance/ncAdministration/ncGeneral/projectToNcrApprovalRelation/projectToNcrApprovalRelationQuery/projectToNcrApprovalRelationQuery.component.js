// LINT_TAG 86F5352DE5BF1E618FD985AF5C95B266D207D61BDB1C1D7623619FC0D421EA42
'use strict';

import template from './projectToNcrApprovalRelationQuery.html!text';
import controller from './projectToNcrApprovalRelationQuery.controller';

let projectToNcrApprovalRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationQueryComponent;