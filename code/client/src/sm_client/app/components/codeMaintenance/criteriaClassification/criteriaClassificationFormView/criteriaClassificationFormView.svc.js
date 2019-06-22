// LINT_TAG BA8E32830884131ECC14085DE53439E5BF0946F137CE628FC06974919797750B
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
