// LINT_TAG 522218F8330DC7CFDA0881C051F1C205DF2C6524D578B4E86B5876E2F92BC3EC
'use strict';
import $log from 'hlog';

class smGeneralService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    saveSmGeneral(smRecord) {
        return this.dataService.saveSmRecord(smRecord).then(result => result.data);
    }

    saveCaRecord(caRecord) {
        return this.dataService.saveCaIdentification(caRecord).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new smGeneralService(dataService);
    }
}

smGeneralService.factory.$inject = [ 'dataService' ];
export default smGeneralService;
