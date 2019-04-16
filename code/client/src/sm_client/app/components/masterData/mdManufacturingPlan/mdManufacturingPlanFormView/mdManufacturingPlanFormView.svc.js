'use strict';

class MdManufacturingPlanFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new MdManufacturingPlanFormViewService(dataService);
    }
}

MdManufacturingPlanFormViewService.factory.$inject = ['dataService'];

export default MdManufacturingPlanFormViewService;