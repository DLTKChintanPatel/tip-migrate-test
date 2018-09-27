// LINT_TAG 643EA7069868E9691EAD778AE12A0AF17A1FA636B909529A2E15FC608E594F2D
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