'use strict';

class dispositionCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeListService( dataService );
    }
}

dispositionCodeListService.factory.$inject = [ 'dataService' ];
export default dispositionCodeListService;