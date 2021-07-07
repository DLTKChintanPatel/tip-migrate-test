// LINT_TAG F0BC0F42D288D14BB8207BC047CB585B133CEB34B70E5568AA17026194A177F1
'use strict';

class CharManagementFormViewService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    validateSupplier(params) {
        return this.dataService.getSupplierName(params).then(result => result.data);
    }

    getAqlSampleList(request) {
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getDescriptionListsData() {
        return this.dataService.getDescriptionListsData().then(result => result.data);
    }

    static factory (dataService) {
        return new CharManagementFormViewService(dataService);
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;