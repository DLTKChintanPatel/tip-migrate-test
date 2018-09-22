// LINT_TAG ABBBFDBE412081D0F5789B047F26521829EDB714D2A6D52F5B2E2D21B08586A1
'use strict';

import template from './projectToNcrApprovalRelationList.html!text';
import controller from './projectToNcrApprovalRelationList.controller';

let projectToNcrApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationListComponent;