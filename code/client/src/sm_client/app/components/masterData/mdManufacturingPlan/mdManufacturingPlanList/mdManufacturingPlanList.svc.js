// LINT_TAG B8FFB527291AB1290721D5BCB3A434AFDBC16DC391BE2EC23C75C367A375D767
'use strict';

class MdManufacturingPlanListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getManufacturingPlanQueryList(params) {
        return this.dataService.getManufacturingPlanQueryList(params).then(result => result.data);
    }

    getManufacturingPlanForDashboard(params) {
        return this.dataService.getManufacturingPlanForDashboard(params).then(result => result.data);
    }

    static factory (dataService) {
        return new MdManufacturingPlanListService(dataService);
    }
}

MdManufacturingPlanListService.factory.$inject = [ 'dataService' ];

export default MdManufacturingPlanListService;