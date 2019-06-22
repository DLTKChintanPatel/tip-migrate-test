'use strict';

class workCenterListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new workCenterListService( dataService );
    }
}

workCenterListService.factory.$inject = [ 'dataService' ];
export default workCenterListService;