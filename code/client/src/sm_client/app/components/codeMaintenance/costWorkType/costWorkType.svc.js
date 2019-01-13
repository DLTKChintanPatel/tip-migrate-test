// LINT_TAG 6AB044145183E0736C81B7071C9B458BF0A54FB56F3F98A8B931F161CC46A17C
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