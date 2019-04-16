'use strict';

class MdManufacturingPlanOperationCodeService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new MdManufacturingPlanOperationCodeService(dataService);
    }
}

MdManufacturingPlanOperationCodeService.factory.$inject = ['dataService'];

export default MdManufacturingPlanOperationCodeService;