'use strict';

class tmPersonnelClassFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelClassFormViewService( dataService );
    }
}

tmPersonnelClassFormViewService.factory.$inject = [ 'dataService' ];
export default tmPersonnelClassFormViewService;
