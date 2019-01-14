// LINT_TAG 7DDA52B3B97A63D3C0509AB22D165D5C3262D353FB00858F91A64B6C680EBF28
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