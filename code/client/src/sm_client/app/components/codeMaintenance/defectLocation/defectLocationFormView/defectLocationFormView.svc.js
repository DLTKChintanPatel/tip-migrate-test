'use strict';

class defectLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new defectLocationFormViewService( dataService );
    }
}

defectLocationFormViewService.factory.$inject = [ 'dataService' ];
export default defectLocationFormViewService;
