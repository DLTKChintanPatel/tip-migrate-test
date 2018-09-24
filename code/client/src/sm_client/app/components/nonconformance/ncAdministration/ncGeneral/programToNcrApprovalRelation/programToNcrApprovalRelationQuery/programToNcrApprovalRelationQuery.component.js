// LINT_TAG B78A3720B6DC5A7A85AAE2879FB7D73C351F29E70EF8029ED023135AC9F8AB26
'use strict';

import template from './programToNcrApprovalRelationQuery.html!text';
import controller from './programToNcrApprovalRelationQuery.controller';

let programToNcrApprovalRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationQueryComponent;