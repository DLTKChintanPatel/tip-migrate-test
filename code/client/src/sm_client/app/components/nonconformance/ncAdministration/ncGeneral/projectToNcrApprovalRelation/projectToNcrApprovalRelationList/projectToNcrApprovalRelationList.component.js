// LINT_TAG 86CC179C19E63FA2475318765B330F5AD984A666AE1CC6CEA4B8685F18DEF7B9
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