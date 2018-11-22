// LINT_TAG C337AC6EB20AE07D951909193A4938E5668C2205317178A1FD34026B8FC79169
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