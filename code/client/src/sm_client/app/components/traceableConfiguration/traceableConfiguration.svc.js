'use strict';

class TraceableConfigurationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new TraceableConfigurationService( dataService );
    }
}

TraceableConfigurationService.factory.$inject = [ 'dataService' ];
export default TraceableConfigurationService;
