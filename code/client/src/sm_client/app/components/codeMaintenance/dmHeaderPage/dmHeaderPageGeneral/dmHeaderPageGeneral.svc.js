// LINT_TAG AE7F0A1B6CBA738B1D2A4F7A465D2E7E1B54FCFBBFCF1C29CB4C3E27F0C7014C
'use strict';

class dmHeaderPageGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new dmHeaderPageGeneralService(dataService);
    }
}

dmHeaderPageGeneralService.factory.$inject = ['dataService'];
export default dmHeaderPageGeneralService;
