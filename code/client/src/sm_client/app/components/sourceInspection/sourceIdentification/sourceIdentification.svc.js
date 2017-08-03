'use strict';
import $log from 'hlog';

class sourceIdentificationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    

      static factory(dataService) {
        return new sourceIdentificationService(dataService);
    }
}

sourceIdentificationService.factory.$inject = ['dataService'];
export default sourceIdentificationService;
