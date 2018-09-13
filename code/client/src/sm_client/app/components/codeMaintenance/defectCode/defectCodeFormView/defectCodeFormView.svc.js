'use strict';

class defectCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectCodeFormViewService( dataService );
    }
}

defectCodeFormViewService.factory.$inject = [ 'dataService' ];
export default defectCodeFormViewService;
