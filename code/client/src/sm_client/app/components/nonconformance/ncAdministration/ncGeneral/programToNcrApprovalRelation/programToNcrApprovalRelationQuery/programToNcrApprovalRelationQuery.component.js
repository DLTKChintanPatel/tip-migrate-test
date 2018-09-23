// LINT_TAG E6A4E3F71B913C3D5A6F31B07D02EA46C03FC24B0B2E84AD69CEA99C4A09A030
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