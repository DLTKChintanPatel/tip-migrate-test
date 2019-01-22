// LINT_TAG 55AB79FBD5767956373A4D3CA9923B5D862377E4F1217494A183216AACE762DC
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
