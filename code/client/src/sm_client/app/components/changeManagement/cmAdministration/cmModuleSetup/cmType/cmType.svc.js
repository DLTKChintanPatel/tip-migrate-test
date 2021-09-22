// LINT_TAG 376958A865A02709CBD0E43B3A41C5A30FE9CA9358E6F1281B5E7EB1B1E9BB95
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

    validateAssignToData(params) {
        return this.dataService.validateAssignToData(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CmTypeService(dataService);
    }
}

CmTypeService.factory.$inject = [ 'dataService' ];

export default CmTypeService;