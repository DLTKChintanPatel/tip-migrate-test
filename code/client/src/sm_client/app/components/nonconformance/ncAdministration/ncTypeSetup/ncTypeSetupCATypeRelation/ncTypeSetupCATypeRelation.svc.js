'use strict';
import $log from 'hlog';

class ncTypeSetupCATypeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupCATypeRelationService(dataService);
    }
}

ncTypeSetupCATypeRelationService.factory.$inject = ['dataService'];
export default ncTypeSetupCATypeRelationService;