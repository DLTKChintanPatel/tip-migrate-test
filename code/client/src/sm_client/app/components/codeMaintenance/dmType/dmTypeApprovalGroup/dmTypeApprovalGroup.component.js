'use strict';

import template from './dmTypeApprovalGroup.html!text';
import controller from './dmTypeApprovalGroup.controller';

let dmTypeApprovalGroupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmTypeApprovalGroupComponent;