'use strict';

class defectCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeListService( dataService );
    }
}

defectCodeListService.factory.$inject = [ 'dataService' ];
export default defectCodeListService;