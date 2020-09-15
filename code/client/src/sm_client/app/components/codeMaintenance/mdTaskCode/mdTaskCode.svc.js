// LINT_TAG 182C9BB83DE33806E75E8E2BBABACE698A1314B2A55D2A6D128E0CD01A150367
'use strict';

class MDTaskCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    updateSaveMdTaskCode(params){
        return this.dataService.updateMDTaskCode(params).then(result => result.data);
    }
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new MDTaskCodeService( dataService );
    }
}

MDTaskCodeService.factory.$inject = [ 'dataService' ];
export default MDTaskCodeService;