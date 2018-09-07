'use strict';

class binLocationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new binLocationFormViewService( dataService );
    }
}

binLocationFormViewService.factory.$inject = [ 'dataService' ];
export default binLocationFormViewService;
