// LINT_TAG FB8A07362D987A6D43A8A81C1D8E8BCB23947E390DD80BDDAD20660383275C89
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