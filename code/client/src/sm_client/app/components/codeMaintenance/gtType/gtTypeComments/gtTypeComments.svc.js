'use strict';
import $log from 'hlog';

class gtTypeCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new gtTypeCommentsService(dataService);
    }
}

gtTypeCommentsService.factory.$inject = ['dataService'];
export default gtTypeCommentsService;