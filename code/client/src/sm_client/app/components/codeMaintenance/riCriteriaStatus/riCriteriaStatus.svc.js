// LINT_TAG A14ED0DB8993972014C5ED6C2D588F21B85FDA58408AC262B8BDAA26A3A712FD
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