'use strict';

class tmPersonnelClassListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelClassListService( dataService );
    }
}

tmPersonnelClassListService.factory.$inject = [ 'dataService' ];
export default tmPersonnelClassListService;
