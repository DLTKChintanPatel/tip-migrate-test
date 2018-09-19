// LINT_TAG FB50A37410CC8DFF45FB9C8B69DF7194D4AE6E5E1540808CA08BEF509BAF6EDF
'use strict';

class defectLocationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationListService( dataService );
    }
}

defectLocationListService.factory.$inject = [ 'dataService' ];
export default defectLocationListService;