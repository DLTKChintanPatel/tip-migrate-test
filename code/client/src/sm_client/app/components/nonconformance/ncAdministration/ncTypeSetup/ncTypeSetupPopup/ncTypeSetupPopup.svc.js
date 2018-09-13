'use strict';
import $log from 'hlog';

class ncTypeSetupPopupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupPopupService(dataService);
    }
}

ncTypeSetupPopupService.factory.$inject = ['dataService'];
export default ncTypeSetupPopupService;