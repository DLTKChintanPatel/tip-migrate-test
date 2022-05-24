// LINT_TAG E218EC9A097B6A4E0ABFE80828F6F918372CD4F7CCAF4FA20247A04220105B67
'use strict';

import template from './programToNcrApprovalRelationResult.html-modified.js';
import controller from './programToNcrApprovalRelationResult.controller';

let programToNcrApprovalRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationResultComponent;