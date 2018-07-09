'use strict';

class DocumentViewerService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DocumentViewerService( dataService );
    }
}

DocumentViewerService.factory.$inject = [ 'dataService' ];
export default DocumentViewerService;
