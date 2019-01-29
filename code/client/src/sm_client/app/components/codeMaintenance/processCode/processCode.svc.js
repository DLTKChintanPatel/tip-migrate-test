// LINT_TAG 3AD2510A6DEE811EA244CB14849DD81556D086BC5402DBCCC6F2ACB985C65071
'use strict';

class ProcessCodeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ProcessCodeService( dataService );
    }
}

ProcessCodeService.factory.$inject = [ 'dataService' ];
export default ProcessCodeService;