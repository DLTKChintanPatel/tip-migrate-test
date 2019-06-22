'use strict';

class complaintCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new complaintCodeFormViewService( dataService );
    }
}

complaintCodeFormViewService.factory.$inject = [ 'dataService' ];
export default complaintCodeFormViewService;
