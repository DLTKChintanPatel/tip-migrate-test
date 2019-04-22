'use strict';

class ProjectToPlanApprovalRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    
    static factory (dataService) {
        return new ProjectToPlanApprovalRelationService(dataService);
    }
}

ProjectToPlanApprovalRelationService.factory.$inject = ['dataService'];

export default ProjectToPlanApprovalRelationService;