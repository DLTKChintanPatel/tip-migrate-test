// LINT_TAG 779AD5D8395A3DACDD8050265776B1B6D3BFA4C04973C3F7E83BF8A7EB460FED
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