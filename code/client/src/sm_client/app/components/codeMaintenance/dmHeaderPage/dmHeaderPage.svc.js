// LINT_TAG 9BF48B64027229D6DA74DFF044CC51D3C427D7EBAEF9149F7BB73A425CE5B7E7
'use strict';

class DmHeaderPageService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DmHeaderPageService( dataService );
    }
}

DmHeaderPageService.factory.$inject = [ 'dataService' ];
export default DmHeaderPageService;


