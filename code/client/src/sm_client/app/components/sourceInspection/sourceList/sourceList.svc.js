'use strict';
import $log from 'hlog';

class sourceListService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    

      static factory(dataService) {
        return new sourceListService(dataService);
    }
}

sourceListService.factory.$inject = ['dataService'];
export default sourceListService;
