// LINT_TAG C15E1AD885B1193A75DFB5BBAA3F514F03BAA47B2BD055F0D6622047BE18DF68
'use strict';

class ChDefaultsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSourceCodeList(params) {
        return this.dataService.getSourceCodeList(params).then(result => result.data);
    }

    getChCustomerTypeList(params) {
        return this.dataService.getChCustomerTypeList(params).then(result => result.data);
    }

    getEventLocationListForCodeMaintenance(params) {
        return this.dataService.getEventLocationListForCodeMaintenance(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChDefaultsService(dataService);
    }
}

ChDefaultsService.factory.$inject = ['dataService'];
export default ChDefaultsService;