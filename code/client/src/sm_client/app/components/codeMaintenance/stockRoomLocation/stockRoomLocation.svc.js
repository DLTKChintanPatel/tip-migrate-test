// LINT_TAG FE1FA6AD12BB26352A5D19B495AA48BC5158007343B35A9D094B907F340D42F5
'use strict';

class StockRoomLocationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StockRoomLocationService( dataService );
        }
    
}

StockRoomLocationService.factory.$inject = [ 'dataService' ];
export default StockRoomLocationService;
