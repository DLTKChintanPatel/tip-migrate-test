'use strict';

class MdManufacturingPlanService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new MdManufacturingPlanService(dataService);
    }
}

MdManufacturingPlanService.factory.$inject = ["dataService"];

export default MdManufacturingPlanService;