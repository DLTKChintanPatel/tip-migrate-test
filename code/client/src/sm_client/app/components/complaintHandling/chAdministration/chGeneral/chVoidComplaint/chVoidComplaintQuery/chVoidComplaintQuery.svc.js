// LINT_TAG 5D99A78C651DFD0F4C84D3B477F4CCBCD8244342244647FA3E675658940B414A
'use strict';

class ChVoidComplaintQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    chGetVoidComplaintList(params) {
        return this.dataService.chGetVoidComplaintList(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChVoidComplaintQueryService(dataService);
    }
}

ChVoidComplaintQueryService.factory.$inject = ['dataService'];
export default ChVoidComplaintQueryService;
