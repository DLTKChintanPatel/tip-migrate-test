// LINT_TAG 54B66DD56E15C88AD98E146D2A8DC34B6AE2745E3B32ED66193FB849B2A77CF2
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
