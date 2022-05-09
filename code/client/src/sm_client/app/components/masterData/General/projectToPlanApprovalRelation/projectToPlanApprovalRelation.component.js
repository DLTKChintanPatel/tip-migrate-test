'use strict';
import template from './projectToPlanApprovalRelation.html';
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