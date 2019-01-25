// LINT_TAG B98E87166811E43C4BE383741FE0CAFB26E8F2A2A532F52A85A1691E3FE8A483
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