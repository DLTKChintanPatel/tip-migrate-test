'use strict';
import $log from 'hlog';

class ncTypeSetupCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupCommentsService(dataService);
    }
}

ncTypeSetupCommentsService.factory.$inject = ['dataService'];
export default ncTypeSetupCommentsService;