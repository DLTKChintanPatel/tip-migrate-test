// LINT_TAG 681DC85AD6303838A4BDEACF197189DA769B49CEADB9395AC16F90492919F295
'use strict';

import template from './projectToNcrApprovalRelationResult.html!text';
import controller from './projectToNcrApprovalRelationResult.controller';

let projectToNcrApprovalRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationResultComponent;