// LINT_TAG FB14960E87E5003A8287D4FCED1151DCD00CAE834D374DAEAE9636CF9021FFF6
'use strict';

class RiCriteriaClassificationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    deleteOrReactivateRiCriteriaClassificationRecord(params) {
        return new Promise((resolve, reject) => {
            resolve([]);
        });
        // return this.dataService.saveOrUpdateRiCriteriaClassification(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiCriteriaClassificationService( dataService );
    }
}

RiCriteriaClassificationService.factory.$inject = [ 'dataService' ];
export default RiCriteriaClassificationService;