// LINT_TAG 4AC529461B81BCD26AA61D1FD836BD27F66EA5885C277C964600FEAFD4174CB5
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