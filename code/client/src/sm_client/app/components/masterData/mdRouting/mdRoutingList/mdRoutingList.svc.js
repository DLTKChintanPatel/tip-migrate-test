'use strict';

class mdRoutingListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new mdRoutingListService( dataService );
    }
}

mdRoutingListService.factory.$inject = [ 'dataService' ];
export default mdRoutingListService;