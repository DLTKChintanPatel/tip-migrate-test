// LINT_TAG B30BAFB65DC5DF8040809A92C604FAC94E475CB85022E5A619961D9FA312993A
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