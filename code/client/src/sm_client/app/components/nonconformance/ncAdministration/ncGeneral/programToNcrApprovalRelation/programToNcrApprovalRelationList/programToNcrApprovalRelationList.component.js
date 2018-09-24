// LINT_TAG CEFAAE02881E486B6387229F8C636EC1656C783B9636E3FD21F37E9BA8D89E61
'use strict';

import template from './programToNcrApprovalRelationList.html!text';
import controller from './programToNcrApprovalRelationList.controller';

let programToNcrApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default programToNcrApprovalRelationListComponent;