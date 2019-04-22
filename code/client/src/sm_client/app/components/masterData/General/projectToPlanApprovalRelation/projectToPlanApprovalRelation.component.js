'use strict';
import template from './projectToPlanApprovalRelation.html!text';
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