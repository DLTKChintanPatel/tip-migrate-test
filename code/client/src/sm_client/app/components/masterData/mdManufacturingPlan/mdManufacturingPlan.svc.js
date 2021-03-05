// LINT_TAG 80419D98FE3E5F9328BC0C17672881C9D9E663CE204C01075B895CAD4A9FA8D
'use strict';

class MdManufacturingPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveUpdateManufacturingPlan(params) {
        return this.dataService.saveUpdateManufacturingPlan(params).then(result => result.data);
    }

    cancelManufacturingPlanRevision(params) {
        return this.dataService.cancelManufacturingPlanRevision(params).then(result => result.data);
    }

    applyPriorReleasedManufacturingPlan(params) {
        return this.dataService.applyPriorReleasedManufacturingPlan(params).then(result => result.data);
    }

    getGPlanningTypeList(params) {
        return this.dataService.getGPlanningTypeList(params).then(result => result.data);
    }

    getPlanningApprovalTypeList(params) {
        return this.dataService.getPlanningApprovalTypeList(params).then(result => result.data);
    }

    downloadMfgPlanReport( params ) {
        return this.dataService.downloadMfgPlanReport(params);
    }

    static factory(dataService) {
        return new MdManufacturingPlanService(dataService);
    }
}

MdManufacturingPlanService.factory.$inject = [ "dataService" ];

export default MdManufacturingPlanService;