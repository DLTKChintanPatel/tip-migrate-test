// LINT_TAG 9B3A7B5C429B052AB378AAEA102DCA09EAC5979B856E7278EC6F2F17EA78E318
'use strict';

import template from './projectToNcrApprovalRelationResult.html!text';
import controller from './projectToNcrApprovalRelationResult.controller';

let projectToNcrApprovalRelationResultComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default projectToNcrApprovalRelationResultComponent;