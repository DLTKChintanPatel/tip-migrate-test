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