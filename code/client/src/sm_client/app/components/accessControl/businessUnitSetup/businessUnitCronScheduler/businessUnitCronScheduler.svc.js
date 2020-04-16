// LINT_TAG 1B54240D4B82CEB591AB45678C5038E900B401C693E8F8311FBB82872616232
'use strict';

class BusinessUnitCronSchedulerService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new BusinessUnitCronSchedulerService(dataService);
    }
}

BusinessUnitCronSchedulerService.factory.$inject = ['dataService'];
export default BusinessUnitCronSchedulerService;