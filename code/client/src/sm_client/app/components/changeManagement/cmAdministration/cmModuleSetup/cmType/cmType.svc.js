// LINT_TAG F078325B83C77D76641376A80E0C5B12FE54D3CDD5611690F3DEECD7F0B2DD3
'use strict';

class CmTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveOrUpdateCmType(params) {
        return this.dataService.saveOrUpdateCmType(params).then(result => result.data);
    }

    getCmTypeHistList(params) {
        return this.dataService.getCmTypeHistList(params).then(result => result.data);
    }

    deleteCmType(params) {
        return this.dataService.deleteCmType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CmTypeService(dataService);
    }
}

CmTypeService.factory.$inject = [ 'dataService' ];

export default CmTypeService;