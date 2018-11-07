// LINT_TAG 7BA69624C3AB177DF92EF73FFBB04964F143BFEEBD72DBEDBD8A7E465EC2D355
'use strict';

class EscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new EscalationService(dataService);
    }
}

EscalationService.factory.$inject = ['dataService'];
export default EscalationService;