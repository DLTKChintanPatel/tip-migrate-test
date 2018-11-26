// LINT_TAG E9DA86F5C2175834F4287998A9466D0D29F281FB14D71DB2F52B6791123B71B8
'use strict';

class StockRoomService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new StockRoomService( dataService );
        }
    
}

StockRoomService.factory.$inject = [ 'dataService' ];
export default StockRoomService;
