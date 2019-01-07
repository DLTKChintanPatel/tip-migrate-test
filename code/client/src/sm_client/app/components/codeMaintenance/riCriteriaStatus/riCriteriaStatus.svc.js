// LINT_TAG 1F57D8BE2A6B6CF98BAA523B77E0F4E9A394DE283ED2EB9D64ECB5EA379BAF36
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