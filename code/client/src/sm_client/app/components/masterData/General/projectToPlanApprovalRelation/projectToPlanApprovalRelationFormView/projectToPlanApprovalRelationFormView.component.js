'use strict';

import template from './projectToPlanApprovalRelationFormView.html-modified.js';
import controller from './projectToPlanApprovalRelationFormView.controller';

let projectToPlanApprovalRelationFormViewComponent = function() {
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default projectToPlanApprovalRelationFormViewComponent;