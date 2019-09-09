'use strict';

class qualitativeIndicatorListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new qualitativeIndicatorListService( dataService );
    }
}

qualitativeIndicatorListService.factory.$inject = [ 'dataService' ];
export default qualitativeIndicatorListService;