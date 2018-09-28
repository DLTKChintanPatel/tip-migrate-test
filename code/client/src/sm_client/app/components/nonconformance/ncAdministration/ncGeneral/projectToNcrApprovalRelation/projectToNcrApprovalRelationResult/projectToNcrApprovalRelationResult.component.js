// LINT_TAG CDFF72951EE7DC6F7C9515EFB81A472FE6411256A0FBCF4BE8A160CF4FD564CB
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