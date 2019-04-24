'use strict';

class MdManufacturingPlanListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getManufacturingPlanQueryList(params) {
        return this.dataService.getManufacturingPlanQueryList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new MdManufacturingPlanListService(dataService);
    }
}

MdManufacturingPlanListService.factory.$inject = ['dataService'];

export default MdManufacturingPlanListService;