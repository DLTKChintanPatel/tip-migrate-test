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

    static factory (dataService) {
        return new MdManufacturingPlanFormViewService(dataService);
    }
}

MdManufacturingPlanFormViewService.factory.$inject = ['dataService'];

export default MdManufacturingPlanFormViewService;