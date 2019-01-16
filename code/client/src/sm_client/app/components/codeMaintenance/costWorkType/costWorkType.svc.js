// LINT_TAG 7F45B6B3E56F9AF668A92889F2258901D2098BB3F1595DA7A82643EEAD8FF78B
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