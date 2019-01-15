// LINT_TAG 8DAED407CC90D73F2F75E4C8DE1299D72DDB208A13CB4BB574C52222707BD4D4
'use strict';

class CostWorkTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCostWorkTypeList(params) {
        return this.dataService.getCostWorkTypeList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CostWorkTypeQueryService( dataService );
    }
}

CostWorkTypeQueryService.factory.$inject = [ 'dataService' ];
export default CostWorkTypeQueryService;