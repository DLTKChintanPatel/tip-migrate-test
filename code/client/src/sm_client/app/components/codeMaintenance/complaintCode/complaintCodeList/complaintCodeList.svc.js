'use strict';

class complaintCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new complaintCodeListService( dataService );
    }
}

complaintCodeListService.factory.$inject = [ 'dataService' ];
export default complaintCodeListService;