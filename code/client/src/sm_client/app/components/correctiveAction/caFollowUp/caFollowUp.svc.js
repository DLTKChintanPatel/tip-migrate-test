'use strict';
import $log from 'hlog';

class caFollowUpService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveCaRecord(caRecord) {
        return this.dataService.saveCaIdentification(caRecord).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new caFollowUpService(dataService);
    }
}

caFollowUpService.factory.$inject = ['dataService'];
export default caFollowUpService;
