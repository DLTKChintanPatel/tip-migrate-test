// LINT_TAG B091CAFFD878945204BC4D37665A1676CAFFCE0B8020F6463FE42A72350D4A02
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
