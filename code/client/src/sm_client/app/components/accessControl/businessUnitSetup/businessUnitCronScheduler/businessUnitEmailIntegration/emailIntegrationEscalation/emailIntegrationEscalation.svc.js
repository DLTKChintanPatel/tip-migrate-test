// LINT_TAG BFCD23E2686FC9B23AB8D905AC4A1DBEDEE6F6C7DE9C70E972D563B1A883BA31
'use strict';

class EmailIntegrationEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EmailIntegrationEscalationService(dataService);
    }
}

EmailIntegrationEscalationService.factory.$inject = [ 'dataService' ];

export default EmailIntegrationEscalationService;