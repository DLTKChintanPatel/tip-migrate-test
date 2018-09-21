// LINT_TAG 107B3150A55EF28A77AC45072EA2368E8021406990D7D344EAAF5144233B207C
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