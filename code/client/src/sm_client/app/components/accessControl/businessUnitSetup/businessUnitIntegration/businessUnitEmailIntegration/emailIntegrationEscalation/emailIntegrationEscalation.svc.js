// LINT_TAG 10EA5389A0E4CDE6D00DD3C5045E1DBBC70B1A8B355B5F10E1403302C177A9CE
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