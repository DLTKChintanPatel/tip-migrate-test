// LINT_TAG 6E909CF51BEF189E43B6609D8CBB61EED64E895636DFFD5E33B534C30AF9E18A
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