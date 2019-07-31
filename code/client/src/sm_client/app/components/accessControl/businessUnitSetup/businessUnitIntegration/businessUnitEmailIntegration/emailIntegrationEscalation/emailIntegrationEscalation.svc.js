// LINT_TAG 9B3B91A295889C813B56326CB50B5CF2A29B22CB68CD31E7A36557A394827104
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