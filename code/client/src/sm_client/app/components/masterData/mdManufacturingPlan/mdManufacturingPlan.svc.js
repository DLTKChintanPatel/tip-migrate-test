// LINT_TAG 35BC32FABA77569188D8294AE3CABB5A01124169162DA7F9B9581B7D6DC07A4C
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