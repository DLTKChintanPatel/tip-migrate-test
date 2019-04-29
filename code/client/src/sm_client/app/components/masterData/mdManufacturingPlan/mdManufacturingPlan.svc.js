'use strict';

class MdManufacturingPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveUpdateManufacturingPlan(params) {
        return this.dataService.saveUpdateManufacturingPlan(params).then(result => result.data);
    }

    static factory(dataService) {
        return new MdManufacturingPlanService(dataService);
    }
}

MdManufacturingPlanService.factory.$inject = ["dataService"];

export default MdManufacturingPlanService;