'use strict';
import template from './projectToPlanApprovalRelation.html-modified.js';
import controller from './projectToPlanApprovalRelationState.controller';

let projectToPlanApprovalRelationComponent = function() {
    return {
    template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
    };
};

export default projectToPlanApprovalRelationComponent;