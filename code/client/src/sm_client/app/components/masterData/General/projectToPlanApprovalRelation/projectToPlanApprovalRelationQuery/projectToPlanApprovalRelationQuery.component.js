'use strict';

import template from './projectToPlanApprovalRelationQuery.html!text';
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