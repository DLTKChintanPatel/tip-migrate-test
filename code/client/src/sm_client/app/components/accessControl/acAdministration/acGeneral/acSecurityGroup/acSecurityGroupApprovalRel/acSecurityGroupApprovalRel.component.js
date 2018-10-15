// LINT_TAG 43A94CBD4DEF79600D89C0DB41A548332EFEC9BD5E3738D70E86778478B5F619
'use strict';

import template from './acSecurityGroupApprovalRel.html!text';
import controller from './acSecurityGroupApprovalRel.controller';

let acSecurityGroupApprovalRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupApprovalRelComponent;