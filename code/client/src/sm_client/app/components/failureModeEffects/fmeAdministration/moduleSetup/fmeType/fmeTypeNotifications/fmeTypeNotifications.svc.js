// LINT_TAG 4608092F0104C32E001CEEDAA8FC509AA59F0B1C5C51DE2C5943C427063CE448
'use strict';

class fmeTypeNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new fmeTypeNotificationsService(dataService);
    }
}

fmeTypeNotificationsService.factory.$inject = [ 'dataService' ];

export default fmeTypeNotificationsService;