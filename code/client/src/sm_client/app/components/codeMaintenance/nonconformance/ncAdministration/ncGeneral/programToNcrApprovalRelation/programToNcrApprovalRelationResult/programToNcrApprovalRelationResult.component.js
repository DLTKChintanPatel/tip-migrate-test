// LINT_TAG C97735F43B20DBCCB4501EBF5E2ED0A8704FB327C76B2DFEBFEFBD208A94BBA0
'use strict';

import template from './programToNcrApprovalRelationResult.html!text';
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