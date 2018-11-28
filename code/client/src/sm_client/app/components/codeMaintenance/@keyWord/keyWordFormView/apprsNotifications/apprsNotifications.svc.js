// LINT_TAG FF9BB44347FD19478BC1ADB157B225E4FB6AA0A7B5338C4E4C718F85B3291A2D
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
