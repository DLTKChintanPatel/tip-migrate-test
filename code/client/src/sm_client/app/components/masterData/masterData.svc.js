'use strict';

class MasterDataService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MasterDataService( dataService );
    }
}

MasterDataService.factory.$inject = [ 'dataService' ];
export default MasterDataService;
