'use strict';

class defectCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeQueryService( dataService );
    }
}

defectCodeQueryService.factory.$inject = [ 'dataService' ];
export default defectCodeQueryService;