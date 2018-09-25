// LINT_TAG 1F1CCDD99BCC2E6A26B8F9B5BBF187C868E8BDF6BF509DDDDE6CC5627C27D522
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