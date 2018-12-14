// LINT_TAG 70E9174A39D82167DB7A3AADCAEC690EBCA184AFE3FF77036C5B38EA28DEE94E
'use strict';

class SessionVariablesService {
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
        return new SessionVariablesService(dataService);
    }
}

SessionVariablesService.factory.$inject = ['dataService'];
export default SessionVariablesService;