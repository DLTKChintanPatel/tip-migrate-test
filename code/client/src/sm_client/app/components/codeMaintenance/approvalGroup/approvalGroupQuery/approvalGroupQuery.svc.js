// LINT_TAG 9ADBE3188DDADC3F518123C0D64794789BFD0D0AA55B74ECA04508F0E63EA5B3
'use strict';

class approvalgroupQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findApprovalGroup(params) {
        return this.dataService.findApprovalGroup(params).then(result => result.data);
    }

    static factory(dataService) {
        return new approvalgroupQueryService(dataService);
    }
}

approvalgroupQueryService.factory.$inject = ['dataService'];
export default approvalgroupQueryService;
