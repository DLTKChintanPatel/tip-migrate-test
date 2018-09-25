// LINT_TAG 9EFD257E06EF07186A6F768E8F8C0A54A715FCBD644F3FD54F92FA0539ED66D3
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