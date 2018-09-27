// LINT_TAG 8C48BC94093BB245300725C12CC37804712ECDF15F3073DAF98CD22807689E00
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