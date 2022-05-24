// LINT_TAG 3DFF5DBC0A81329D04DC0B990867D30DD930EB3C61CAD94FD0B4759427A9AD99
'use strict';

import template from './projectToNcrApprovalRelationResult.html-modified.js';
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