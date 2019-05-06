// LINT_TAG C5F95A14265331116DCC0D6E1C540D83E7A39E78212A6DF72C4CDAE0A7B0779E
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

    static factory(dataService) {
        return new MdManufacturingPlanService(dataService);
    }
}

MdManufacturingPlanService.factory.$inject = ["dataService"];

export default MdManufacturingPlanService;