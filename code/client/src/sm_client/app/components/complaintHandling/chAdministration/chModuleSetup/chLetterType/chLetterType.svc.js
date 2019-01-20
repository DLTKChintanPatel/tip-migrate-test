// LINT_TAG 859337DC5EECFC12031D53EC230B5C50A9E96DFE1F7037C1251F6A1BCFB0449B
'use strict';

class ChLetterTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.updateSaveChLetterType(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new ChLetterTypeService( dataService );
    }
}

ChLetterTypeService.factory.$inject = [ 'dataService' ];
export default ChLetterTypeService;