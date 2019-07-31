// LINT_TAG A74C119D6FE58850E01DBBDDC61B7072271B06CFA38CF34E8B2D37BFD6BC3BE7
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