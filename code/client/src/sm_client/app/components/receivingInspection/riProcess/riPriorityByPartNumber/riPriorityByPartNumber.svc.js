// LINT_TAG 4E083D994EA58819FA8C01EAC63F9992DD43EE3856E01215FB82FDFE1EAFA0A5
'use strict';

class RiPriorityByPartNumberService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiPriorityByPartNumberRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiPriorityByPartNumber(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByPartNumberService( dataService );
    }
}

RiPriorityByPartNumberService.factory.$inject = [ 'dataService' ];
export default RiPriorityByPartNumberService;