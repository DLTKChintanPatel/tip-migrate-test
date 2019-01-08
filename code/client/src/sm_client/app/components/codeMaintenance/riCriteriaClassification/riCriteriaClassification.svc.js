// LINT_TAG 4A76C006B4B02F7BF81725A11FB0AA0916EC24A74B74D707EEF49E8CA662C3F6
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