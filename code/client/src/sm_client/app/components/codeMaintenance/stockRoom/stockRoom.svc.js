// LINT_TAG BED6886B0141894C7F12CEE37B3A28794ECE6299D4BD17578800CB5DA62C5738
'use strict';

class stockRoomService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new stockRoomService( dataService );
    
    
        }
    
}

stockRoomService.factory.$inject = [ 'dataService' ];
export default stockRoomService;
