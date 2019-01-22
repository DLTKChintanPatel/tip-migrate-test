// LINT_TAG FA0935CE0F076B243B9C239F5C941180810228E08552DE1B33693F6B5200AB9A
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