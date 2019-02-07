// LINT_TAG 3B64BB27D7014C6270195534DAB9BAAECC067E456963B175896FD1D275499ACE
'use strict';

class DMEscalationService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new DMEscalationService(dataService);
    }
}

DMEscalationService.factory.$inject = ['dataService'];
export default DMEscalationService;
