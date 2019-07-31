// LINT_TAG 7674A86B3860B73C95C6F8B14B45DC45994FB5FA1D7B42FBAD413F20882BB65E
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