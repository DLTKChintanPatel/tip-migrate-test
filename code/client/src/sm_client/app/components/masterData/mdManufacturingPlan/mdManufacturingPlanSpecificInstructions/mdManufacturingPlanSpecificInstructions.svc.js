'use strict';

class MdManufacturingPlanSpecificInstructionsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new MdManufacturingPlanSpecificInstructionsService(dataService);
    }
}

MdManufacturingPlanSpecificInstructionsService.factory.$inject = ['dataService'];

export default MdManufacturingPlanSpecificInstructionsService;