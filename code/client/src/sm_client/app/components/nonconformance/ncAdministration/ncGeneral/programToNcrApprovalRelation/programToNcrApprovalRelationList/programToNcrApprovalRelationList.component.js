// LINT_TAG D6FEFF3A3312BF36C16E730895C6E678DAFC97E8A71714FB9F4FF12D585CDCB2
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