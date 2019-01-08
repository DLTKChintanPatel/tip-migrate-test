// LINT_TAG 49BDD0C8D540A6CDD06AE00942D16DAAC4FF2E16150C77CAF98C3F378C4AFD33
'use strict';

class tmTrainingTypeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmTrainingTypeListService( dataService );
    }
}

tmTrainingTypeListService.factory.$inject = [ 'dataService' ];
export default tmTrainingTypeListService;