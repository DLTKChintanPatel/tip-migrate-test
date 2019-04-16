'use strict';

class MdManufacturingPlanApprovalService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new MdManufacturingPlanApprovalService(dataService);
    }
}

MdManufacturingPlanApprovalService.factory.$inject = ['dataService'];

export default MdManufacturingPlanApprovalService;