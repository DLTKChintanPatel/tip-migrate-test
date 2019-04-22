'use strict';

class ProjectToPlanApprovalRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ProjectToPlanApprovalRelationListService(dataService);
    }
}

ProjectToPlanApprovalRelationListService.factory.$inject = ['dataService'];

export default ProjectToPlanApprovalRelationListService;