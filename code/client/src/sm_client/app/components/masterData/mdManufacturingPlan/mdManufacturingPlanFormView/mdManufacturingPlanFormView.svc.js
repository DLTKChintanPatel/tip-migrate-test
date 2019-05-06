// LINT_TAG 4D1392895D01F4741FD7D800F9BF0E612DF6700BD68DC1F039294B3409BC43CD
'use strict';

class MdManufacturingPlanFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    saveUpdateManufacturingPlan(params) {
        return this.dataService.saveUpdateManufacturingPlan(params).then(result => result.data);
    }

    getGPlanningTypeList(params) {
        return this.dataService.getGPlanningTypeList(params).then(result => result.data);
    }

    getSummaryChangesForPlan(params) {
        return this.dataService.getSummaryChangesForPlan(params).then(result => result.data);
    }

    static factory (dataService) {
        return new MdManufacturingPlanFormViewService(dataService);
    }
}

MdManufacturingPlanFormViewService.factory.$inject = ['dataService'];

export default MdManufacturingPlanFormViewService;
