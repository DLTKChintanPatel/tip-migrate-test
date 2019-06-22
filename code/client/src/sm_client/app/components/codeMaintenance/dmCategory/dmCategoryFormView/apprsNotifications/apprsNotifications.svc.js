// LINT_TAG 5A71B914B74974133D03B1D790B4A9D27C714DFC287D30C6FA017399A423D99D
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
