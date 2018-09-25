// LINT_TAG 5BA9902F1E6881DD9E202ED97F433348D3205BD8A9D2ACC9CE8A03168C533DE7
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