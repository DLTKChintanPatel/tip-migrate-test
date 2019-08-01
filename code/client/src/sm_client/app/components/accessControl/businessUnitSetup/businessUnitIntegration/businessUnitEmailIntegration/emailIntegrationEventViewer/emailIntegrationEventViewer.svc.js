// LINT_TAG B1098A09EA035E004EEB3669312F902AC639210116F256C9A2830C03C3CC7ECB
'use strict';

class EmailIntegrationEventViewerService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EmailIntegrationEventViewerService(dataService);
    }
}

EmailIntegrationEventViewerService.factory.$inject = [ 'dataService' ];

export default EmailIntegrationEventViewerService;