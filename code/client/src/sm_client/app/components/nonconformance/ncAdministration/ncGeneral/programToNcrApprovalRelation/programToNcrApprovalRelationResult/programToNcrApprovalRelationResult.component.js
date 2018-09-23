// LINT_TAG 42B49BFFE7D9AED62E19CF5DB324D1C462B3C443568812E9DC76B56076BF80BC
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