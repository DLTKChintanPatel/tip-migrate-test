// LINT_TAG 2EE6275467DFDE0AD53EBBD214C25424C5E0D7CE6CD6FE940AAC24264B8CD969
'use strict';

class cmTypeNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new cmTypeNotificationsService(dataService);
    }
}

cmTypeNotificationsService.factory.$inject = [ 'dataService' ];

export default cmTypeNotificationsService;