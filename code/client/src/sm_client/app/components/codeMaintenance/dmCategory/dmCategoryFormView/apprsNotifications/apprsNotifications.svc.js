// LINT_TAG F2B452EACF22D487916B708AA2F38E0A3D4DCECDDA7BA48A4595DD74151D2A2F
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
