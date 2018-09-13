'use strict';

class dispositionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeFormViewService( dataService );
    }
}

dispositionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default dispositionCodeFormViewService;
