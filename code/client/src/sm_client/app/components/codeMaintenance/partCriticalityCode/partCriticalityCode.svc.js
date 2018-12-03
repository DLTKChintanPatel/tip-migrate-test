// LINT_TAG 13F22D1140F2A861D23198B6CBD7BA7833F083275706E90DFC512B2C744C7E01
'use strict';

class PartCriticalityCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivatePartCriticalityCode(params) {
        return this.dataService.deleteOrReactivateFindingCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new PartCriticalityCodeService( dataService );
    }
}

PartCriticalityCodeService.factory.$inject = [ 'dataService' ];
export default PartCriticalityCodeService;