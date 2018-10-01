// LINT_TAG D39429CD72ED6454E39572F1E9D262BB3D7836EF7FFB78F825FAFBEC5404AE7
'use strict';

import template from './programToNcrApprovalRelationList.html!text';
import controller from './programToNcrApprovalRelationList.controller';

let programToNcrApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationListComponent;