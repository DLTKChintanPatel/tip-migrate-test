// LINT_TAG E5FA3BDF5C5C91DD21638725B504BFD4DC0CC586DD97E4C33B7BB45983A5769C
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