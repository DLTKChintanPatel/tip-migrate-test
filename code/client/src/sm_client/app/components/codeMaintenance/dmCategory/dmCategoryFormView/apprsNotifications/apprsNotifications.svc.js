// LINT_TAG 7111CD65CA3BCE7E917D86B4C3E8A5EBD009A9919AF9669BFA2059D4B89CF28E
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
