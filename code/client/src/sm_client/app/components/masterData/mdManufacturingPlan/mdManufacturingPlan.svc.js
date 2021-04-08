// LINT_TAG 5E86D8C3165D23D4B44CAEF87B90990C49F22AF7D323E49B0F9215B264BAD458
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

    getApprovalGroupRelationList(params) {
        return this.dataService.getGPlanApprovalGroupList(params).then(result => result.data);
    }

    validatePermissionToDelete(param) {
        return this.dataService.validatePermissionToDelete(param).then(result => result.data);
    }

    static factory(dataService) {
        return new MdManufacturingPlanService(dataService);
    }
}

MdManufacturingPlanService.factory.$inject = [ "dataService" ];

export default MdManufacturingPlanService;
