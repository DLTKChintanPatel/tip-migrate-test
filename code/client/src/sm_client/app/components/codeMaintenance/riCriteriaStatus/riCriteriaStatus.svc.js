// LINT_TAG 9C73D2BE06BFBD5B1DB9FBE20DD611F0D09AF5D8C364017FAF2F6DF85C6660D5
'use strict';

class RiCriteriaStatusService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiCriteriaStatusRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiCriteriaStatus(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiCriteriaStatusService( dataService );
    }
}

RiCriteriaStatusService.factory.$inject = [ 'dataService' ];
export default RiCriteriaStatusService;