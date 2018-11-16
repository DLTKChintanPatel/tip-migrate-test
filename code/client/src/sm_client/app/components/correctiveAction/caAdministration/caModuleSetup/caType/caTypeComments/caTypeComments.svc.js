// LINT_TAG EE61599187C166D3DEC5857901AC5EFBE0673874751482F70B91AE74BB4C6608
'use strict';

class CaTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaTypeCommentsService(dataService);
    }
}

CaTypeCommentsService.factory.$inject = ['dataService'];
export default CaTypeCommentsService;