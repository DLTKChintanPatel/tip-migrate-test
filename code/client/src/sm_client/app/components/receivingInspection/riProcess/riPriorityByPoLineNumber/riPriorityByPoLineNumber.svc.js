// LINT_TAG 4AE439EBE705563BA3FCEDE8C4E374640A19A3F55A48C164042D38FF0F37C31F
'use strict';

class RiPriorityByPoLineNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiPriorityByPoLineNumberRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiPriorityByPoLineNumber(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPoLineNumberService( dataService );
    }
}

RiPriorityByPoLineNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPoLineNumberService;