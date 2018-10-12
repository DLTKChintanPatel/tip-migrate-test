'use strict';

class NcVoidQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getNcVoidList(request).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidQueryService( dataService );
    }
}

NcVoidQueryService.factory.$inject = [ 'dataService' ];
export default NcVoidQueryService;
