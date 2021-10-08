// LINT_TAG ED2C0B71D13575EB16CE0E06D35498390A08AAA13648BF70131101BED67FB6DA
'use strict';

class cmNotificationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new cmNotificationService(dataService);
    }
}

cmNotificationService.factory.$inject = [ 'dataService' ];

export default cmNotificationService;