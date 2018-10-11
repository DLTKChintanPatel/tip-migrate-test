'use strict';

class NcVoidFormService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidFormService( dataService );
    }
}

NcVoidFormService.factory.$inject = [ 'dataService' ];
export default NcVoidFormService;
