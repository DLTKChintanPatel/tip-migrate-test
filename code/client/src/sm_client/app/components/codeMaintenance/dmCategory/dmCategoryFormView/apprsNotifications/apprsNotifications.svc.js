// LINT_TAG 7CBF84370968568C0E9A5E78B0DD22EF9AB51672D0F5C80642C8D9CF934404F1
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
