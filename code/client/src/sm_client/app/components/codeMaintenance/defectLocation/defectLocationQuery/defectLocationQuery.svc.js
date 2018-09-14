'use strict';

class defectLocationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationQueryService( dataService );
    }
}

defectLocationQueryService.factory.$inject = [ 'dataService' ];
export default defectLocationQueryService;