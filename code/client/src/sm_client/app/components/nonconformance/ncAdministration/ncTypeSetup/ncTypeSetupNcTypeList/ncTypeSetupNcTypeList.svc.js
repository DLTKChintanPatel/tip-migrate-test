'use strict';
import $log from 'hlog';

class ncTypeSetupNcTypeListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupNcTypeListService(dataService);
    }
}

ncTypeSetupNcTypeListService.factory.$inject = ['dataService'];
export default ncTypeSetupNcTypeListService;