'use strict';

class MdManufacturingPlanOperationCodeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }
    static factory (dataService) {
        return new MdManufacturingPlanOperationCodeListService(dataService);
    }
}

MdManufacturingPlanOperationCodeListService.factory.$inject = ['dataService'];

export default MdManufacturingPlanOperationCodeListService;