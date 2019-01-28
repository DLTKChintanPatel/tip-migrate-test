// LINT_TAG 6814109526B9DAEFFD7A4BA2A910BDB8E2543D50DBA6F88F71A25374FB9E79CB
'use strict';

class ChVoidComplaintFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    chVoidChIdentificationStatus(params) {
        return this.dataService.chVoidChIdentificationStatus(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChVoidComplaintFormViewService(dataService);
    }
}

ChVoidComplaintFormViewService.factory.$inject = ['dataService'];
export default ChVoidComplaintFormViewService;
