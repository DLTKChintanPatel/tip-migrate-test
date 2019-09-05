'use strict';

class qualitativeIndicatorQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new qualitativeIndicatorQueryService( dataService );
    }
}

qualitativeIndicatorQueryService.factory.$inject = [ 'dataService' ];
export default qualitativeIndicatorQueryService;