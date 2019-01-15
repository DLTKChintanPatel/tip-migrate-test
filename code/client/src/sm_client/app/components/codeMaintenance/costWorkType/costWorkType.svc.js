// LINT_TAG 372AACCC18E52FCB57F807F8715155F001694FE7F143881D9A784E5C4C54049E
'use strict';

class CostWorkTypeService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    updateSaveCostWorkType(params) {
        return this.dataService.updateSaveCostWorkType(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new CostWorkTypeService( dataService );
    }
}

CostWorkTypeService.factory.$inject = [ 'dataService' ];
export default CostWorkTypeService;