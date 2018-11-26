// LINT_TAG DCA80710DD13772412A0CAC60CD0E56855B45042BA573B0AC317303AEFDDBC04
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