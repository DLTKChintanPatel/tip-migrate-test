'use strict';

import template from './projectToPlanApprovalRelationQuery.html-modified.js';
import controller from './projectToPlanApprovalRelationQuery.controller';

let projectToPlanApprovalRelationQueryComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectToPlanApprovalRelationQueryComponent;