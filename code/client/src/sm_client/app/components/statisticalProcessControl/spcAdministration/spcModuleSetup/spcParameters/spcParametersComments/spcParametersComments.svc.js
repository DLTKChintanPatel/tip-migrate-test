// LINT_TAG 69140BB94B68A15052D0C03EBF2B6F84A79CF266753264499F5F8C4A171B358B
'use strict';

class SpcParametersCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpcParametersCommentsService(dataService);
    }
}

SpcParametersCommentsService.factory.$inject = ['dataService'];
export default SpcParametersCommentsService;
