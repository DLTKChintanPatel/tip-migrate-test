// LINT_TAG 13FC6AAF910C8E191FF5E865DC6AE0AD4CC4A5BC1DC053A21113A52D891055C2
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
