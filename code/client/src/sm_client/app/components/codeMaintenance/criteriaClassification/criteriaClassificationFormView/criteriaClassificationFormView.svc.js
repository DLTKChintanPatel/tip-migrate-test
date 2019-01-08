// LINT_TAG 1195DBFDB99A2CCF26214D81567E7F040DE4C883DA3B88273367315409E9C90D
'use strict';

class CriteriaClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveClassCode(params) {
        return this.dataService.updateSaveClassCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CriteriaClassificationFormViewService( dataService );
    }
}

CriteriaClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default CriteriaClassificationFormViewService;
