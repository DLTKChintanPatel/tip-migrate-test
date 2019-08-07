'use strict';

class ncTypeSetupNotificationsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupNotificationsService(dataService);
    }
}

ncTypeSetupNotificationsService.factory.$inject = [ 'dataService' ];
export default ncTypeSetupNotificationsService;