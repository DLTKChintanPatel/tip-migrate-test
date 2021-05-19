// LINT_TAG F58F97871530C00F72E737442CF86CC48C2AF76AA5A6798C985927A2E89100C5
'use strict';

class fmeNotificationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new fmeNotificationService(dataService);
    }
}

fmeNotificationService.factory.$inject = [ 'dataService' ];

export default fmeNotificationService;