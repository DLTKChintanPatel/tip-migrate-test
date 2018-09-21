// LINT_TAG 9BE1F4D3669E3DBCE78C1B643E1ED9AF13D62113A7A5B1EF6F4066F22CB56D1E
'use strict';

import template from './projectToNcrApprovalRelationList.html!text';
import controller from './projectToNcrApprovalRelationList.controller';

let projectToNcrApprovalRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationListComponent;