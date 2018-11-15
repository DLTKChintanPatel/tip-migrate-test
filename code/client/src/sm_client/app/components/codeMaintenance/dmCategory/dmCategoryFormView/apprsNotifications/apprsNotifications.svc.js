// LINT_TAG 3C8A7D46CB216B7E903C73CD5C94E8C073B6BF181B366953EA93D1347853CC2D
'use strict';

class apprsNotificationsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new apprsNotificationsService( dataService );
    }
}

apprsNotificationsService.factory.$inject = [ 'dataService' ];
export default apprsNotificationsService;
