// LINT_TAG E09D499212A1FE46B9ED099A899A1CB65415556E7E9673258EFEB718CD68D87F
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