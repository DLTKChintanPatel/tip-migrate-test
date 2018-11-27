// LINT_TAG EDE129908123E5624CC9C368C1AB22F482D58CFE20676A490E94B979BD3E3148
'use strict';

import template from './ncTypeSetupApprovalGroup.html!text';
import controller from './ncTypeSetupApprovalGroup.controller';

let ncTypeSetupApprovalGroupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupApprovalGroupComponent;