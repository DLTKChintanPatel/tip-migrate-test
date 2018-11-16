// LINT_TAG 2B67C411DDCE2426CC23CDD7BBEB9911A04715392B95796673552310B4542E8C
'use strict';

class NcVoidService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }
	
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new NcVoidService( dataService );
    }
}

NcVoidService.factory.$inject = [ 'dataService' ];
export default NcVoidService;
