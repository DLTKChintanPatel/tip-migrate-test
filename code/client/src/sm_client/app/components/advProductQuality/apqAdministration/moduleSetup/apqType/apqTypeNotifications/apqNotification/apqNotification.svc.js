// LINT_TAG ED2C0B71D13575EB16CE0E06D35498390A08AAA13648BF70131101BED67FB6DA
'use strict';

class apqNotificationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new apqNotificationService(dataService);
    }
}

apqNotificationService.factory.$inject = [ 'dataService' ];

export default apqNotificationService;