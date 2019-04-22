'use strict';

import ProjectToPlanApprovalRelationController from './projectToPlanApprovalRelation.controller';

class ProjectToPlanApprovalRelationStateController extends ProjectToPlanApprovalRelationController {
      constructor(dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $location, $timeout, projectToPlanApprovalRelationService) {
        super('projectToPlanApprovalRelation', projectToPlanApprovalRelationService, dataService, $state, projectToPlanApprovalRelationDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.activate();
    }

    activate() {
        super.activate();        
    }    
}

export default ProjectToPlanApprovalRelationStateController;