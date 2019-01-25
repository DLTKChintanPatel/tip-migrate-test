// LINT_TAG 2B632D3BAEBB66C40749CB2B814841ABA9A9C08AF95372AE0975FE48CCDA89D0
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
