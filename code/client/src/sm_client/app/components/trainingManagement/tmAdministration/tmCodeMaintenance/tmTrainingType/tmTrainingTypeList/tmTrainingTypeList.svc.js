// LINT_TAG 636A4CEB9BE762EF619A6CB5CF6CCB5D6B24292E6C50AC771CCCCA7D7D9C5AC9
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