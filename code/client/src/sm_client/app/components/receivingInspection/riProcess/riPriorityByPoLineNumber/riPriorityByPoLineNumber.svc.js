// LINT_TAG 5FD5542D3DEFEF5C8B73074D58D25FC17766776732CEA63C9B749424A1EF704E
'use strict';

class RiPriorityByPoLineNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteRiPriority(params) {
        return this.dataService.deleteRiPriority(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPoLineNumberService( dataService );
    }
}

RiPriorityByPoLineNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberService;