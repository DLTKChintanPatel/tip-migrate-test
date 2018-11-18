// LINT_TAG ABA9C02375B86318DE8CBCB384580EC8DD455B85F09B1FDD570C6E9EACCBF02
'use strict';

class CaLetterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getCaLetterList(params) {
        return this.dataService.getCaLetterList(params).then(result => result.data);
    }

    updateSaveCaLetterRecord(params) {
        return this.dataService.updateSaveCaLetterRecord(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new CaLetterService(dataService);
    }
}

CaLetterService.factory.$inject = ['dataService'];
export default CaLetterService;