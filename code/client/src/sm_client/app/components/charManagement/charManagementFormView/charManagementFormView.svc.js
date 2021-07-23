// LINT_TAG 2B054A64EEBB48F6E18DDAE7D44EC444A5BCCA74DDA95753E40132C5C51F6D94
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

    static factory (dataService) {
        return new CharManagementFormViewService(dataService);
    }
}

CharManagementFormViewService.factory.$inject = [ 'dataService' ];

export default CharManagementFormViewService;