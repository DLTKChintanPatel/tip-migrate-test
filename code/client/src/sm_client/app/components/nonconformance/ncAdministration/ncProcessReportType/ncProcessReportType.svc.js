// LINT_TAG 527C89EF49BAC9266A01546C5272B8FC610D8DDF448B458DEE77FFAD242112B5
'use strict';

class NcProcessReportTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcProcessReportTypeService( dataService );
    }
}

NcProcessReportTypeService.factory.$inject = [ 'dataService' ];
export default NcProcessReportTypeService;
