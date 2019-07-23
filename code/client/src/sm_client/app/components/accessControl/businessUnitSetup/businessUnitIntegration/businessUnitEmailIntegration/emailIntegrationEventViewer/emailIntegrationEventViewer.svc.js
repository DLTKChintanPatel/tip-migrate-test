// LINT_TAG C74842ABCAA892B6CC436B55D0FE67C3B432F9540267CCA7E3AD9117D2D63B43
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