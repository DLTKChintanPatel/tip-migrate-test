// LINT_TAG 57832B1B5C73F9172ADCADFD8C5078FF80058560AA378021736EBBFBDEC8386D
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