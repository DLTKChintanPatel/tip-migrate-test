// LINT_TAG C8B9DD1D5FD2435B5DA690647D38BD7809FD3E3BB854723C344226FB81036977
'use strict';

import template from './projectToNcrApprovalRelationList.html-modified.js';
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