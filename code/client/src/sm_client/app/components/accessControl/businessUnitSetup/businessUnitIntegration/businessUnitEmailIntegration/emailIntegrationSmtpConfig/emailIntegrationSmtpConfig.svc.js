// LINT_TAG 6D749AFCB9A5772E19FD390C5CAC79DC27302C59A5F0B88EA43C7E3755BF8DDE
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