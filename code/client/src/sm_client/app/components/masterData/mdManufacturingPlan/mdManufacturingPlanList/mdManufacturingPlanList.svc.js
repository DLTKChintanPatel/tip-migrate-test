'use strict';

class MdManufacturingPlanListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new MdManufacturingPlanListService(dataService);
    }
}

MdManufacturingPlanListService.factory.$inject = ['dataService'];

export default MdManufacturingPlanListService;