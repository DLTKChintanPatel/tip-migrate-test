// LINT_TAG D3E58A4FC27C62327D53CEBD8EA715DCB4C9D3DE438EFD9F8525544FAEB6E41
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
