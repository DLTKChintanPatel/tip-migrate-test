'use strict';
import $log from 'hlog';

class caClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    saveCaClosure(request) {
        return this.dataService.saveCaClosure(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caClosureService(dataService);
    }
}

caClosureService.factory.$inject = ['dataService'];
export default caClosureService;
