// LINT_TAG C42AB4FD6DC81117C76083393C364C9E4F8155EB2001DDB49F0F74761AC6DA0C
'use strict';

class ItemMasterService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ItemMasterService( dataService );
    }
}

ItemMasterService.factory.$inject = [ 'dataService' ];
export default ItemMasterService;
