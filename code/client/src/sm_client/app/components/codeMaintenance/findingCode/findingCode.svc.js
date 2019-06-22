// LINT_TAG 1991887EE763213F6DDB03403FDF4B13BB6D00A0E5C2D64C7112F29E0AD235EA
'use strict';

class FindingCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateFindingCode(params) {
        return this.dataService.deleteOrReactivateFindingCode(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new FindingCodeService( dataService );
    }
}

FindingCodeService.factory.$inject = [ 'dataService' ];
export default FindingCodeService;