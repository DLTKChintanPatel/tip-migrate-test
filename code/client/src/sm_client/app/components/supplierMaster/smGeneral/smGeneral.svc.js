// LINT_TAG 3BB09BEA528B1A26863BB95D4312FCE1AA73D100ACA7F994DEA3AF8D7CF10213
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
