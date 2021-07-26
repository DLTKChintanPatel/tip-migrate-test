// LINT_TAG EBFD5CA2097912CBC2C7EB58B978E858586847D5322F9B0ABEDBBED7F2CF10D7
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

    getCharManagementBubbles(params) {
        return this.dataService.getCharManagementBubbles(params).then(result => result.data);
    }

    completeCharManagement(params) {
        return this.dataService.completeCharManagement(params).then(result => result.data);
    }

    static factory (dataService) {
        return new CharManagementFormViewService(dataService);
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;