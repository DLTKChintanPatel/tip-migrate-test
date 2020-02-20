'use strict';

class ProjectToPlanApprovalRelationQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getContractProjectList(params) {
        return this.dataService.getContractProjectList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ProjectToPlanApprovalRelationQueryService(dataService);
    }
}

ProjectToPlanApprovalRelationQueryService.factory.$inject = [ 'dataService' ];

export default ProjectToPlanApprovalRelationQueryService;