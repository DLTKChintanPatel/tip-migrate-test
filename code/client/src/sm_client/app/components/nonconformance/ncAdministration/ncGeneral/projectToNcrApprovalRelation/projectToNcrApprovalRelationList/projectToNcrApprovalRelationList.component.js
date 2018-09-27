// LINT_TAG 86DD49C8928AD1F94078A161B899E5E7A2580F89CDE93D184CC16195D91A8B0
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