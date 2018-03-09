'use strict';
import $log from 'hlog';

class sfeOperationNotesService {
    constructor(dataService) {
        this.dataService = dataService;
    }
    
    static factory(dataService) {
        return new sfeOperationNotesService(dataService);
    }
}

sfeOperationNotesService.factory.$inject = ['dataService'];
export default sfeOperationNotesService;
