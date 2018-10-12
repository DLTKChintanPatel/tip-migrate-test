'use strict';

class NcVoidFormService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    voidNonconform(params) {
        return this.dataService.voidNonconformance(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidFormService( dataService );
    }
}

NcVoidFormService.factory.$inject = [ 'dataService' ];
export default NcVoidFormService;
