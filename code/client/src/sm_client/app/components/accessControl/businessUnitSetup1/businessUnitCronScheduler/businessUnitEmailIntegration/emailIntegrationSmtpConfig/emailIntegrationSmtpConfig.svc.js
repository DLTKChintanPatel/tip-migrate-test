// LINT_TAG 4076F1636721A5781A0E484CB4E621DC196AAEFC453D57A1DF109CA2A7CAF458
'use strict';

class EmailIntegrationSmtpConfigService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EmailIntegrationSmtpConfigService(dataService);
    }
}

EmailIntegrationSmtpConfigService.factory.$inject = [ 'dataService' ];

export default EmailIntegrationSmtpConfigService;