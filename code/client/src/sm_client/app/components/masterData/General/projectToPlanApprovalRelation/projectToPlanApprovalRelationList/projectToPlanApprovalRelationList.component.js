'use strict';

import template from './projectToPlanApprovalRelationList.html-modified.js';
import controller from './projectToPlanApprovalRelationList.controller';

let projectToPlanApprovalRelationListComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectToPlanApprovalRelationListComponent;