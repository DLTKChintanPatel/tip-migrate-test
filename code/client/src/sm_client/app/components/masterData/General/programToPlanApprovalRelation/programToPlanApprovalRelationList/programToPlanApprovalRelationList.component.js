// LINT_TAG 5B220AEF4D38A22C7E3304C43D8E38793DC8158F5B140BEBA85028AA1DC63266
'use strict';
import template from './programToPlanApprovalRelationList.html-modified.js';
import controller from './programToPlanApprovalRelationList.controller';

let programToPlanApprovalRelationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programToPlanApprovalRelationListComponent;
