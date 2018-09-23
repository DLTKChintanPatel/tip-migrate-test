// LINT_TAG 7E9E113AEE6204C4D80615D78C6F467861A7E3E31A95100BB3713FB650C466A1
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