'use strict';

class qualitativeIndicatorFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new qualitativeIndicatorFormViewService( dataService );
    }
}

qualitativeIndicatorFormViewService.factory.$inject = [ 'dataService' ];
export default qualitativeIndicatorFormViewService;