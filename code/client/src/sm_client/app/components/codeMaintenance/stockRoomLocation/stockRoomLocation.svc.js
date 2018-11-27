// LINT_TAG 9CEF4C817F0A78BF6A0FB28A2329AB21C761FE63604D70A65731CCC8866FCB5B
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
