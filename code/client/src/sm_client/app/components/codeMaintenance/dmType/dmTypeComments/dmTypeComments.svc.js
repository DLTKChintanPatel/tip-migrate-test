'use strict';
import $log from 'hlog';

class dmTypeCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new dmTypeCommentsService(dataService);
    }
}

dmTypeCommentsService.factory.$inject = ['dataService'];
export default dmTypeCommentsService;