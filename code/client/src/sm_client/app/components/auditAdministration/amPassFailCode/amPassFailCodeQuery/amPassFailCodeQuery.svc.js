'use strict';
import $log from 'hlog';

class AmPassFailCodeQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAmPassFailCodes(params) {
        return this.dataService.getAmPassFailCodes(params).then(result => result.data);
    }

    static factory(dataService) {
        return new AmPassFailCodeQueryService(dataService);
    }
}

AmPassFailCodeQueryService.factory.$inject = [ 'dataService' ];

export default AmPassFailCodeQueryService;
