// LINT_TAG 818A9B6082A5C2A5D8B5BAD217BFA78B3769CA86BA5132F4AF3477D9192ED00D
'use strict';

class RskTypeService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getRskTypeHistList(params) {
        return this.dataService.getRskTypeHistList(params).then(result => result.data);
    }

    deleteRskTypeRecord(params) {
        return this.dataService.deleteRskTypeRecord(params).then(result => result.data);
    }

    saveOrUpdateRskType(params) {
        return this.dataService.saveOrUpdateRskType(params).then(result => result.data);
    }

    static factory(dataService) {
        return new RskTypeService(dataService);
    }
}

RskTypeService.factory.$inject = [ 'dataService' ];
export default RskTypeService;