// LINT_TAG 9C91C8E3BE984283322B261C06FA3B1E0839D09C1AD7CD177C4E1945FC4FBC88
'use strict';

import template from './projectToNcrApprovalRelationQuery.html!text';
import controller from './projectToNcrApprovalRelationQuery.controller';

let projectToNcrApprovalRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationQueryComponent;