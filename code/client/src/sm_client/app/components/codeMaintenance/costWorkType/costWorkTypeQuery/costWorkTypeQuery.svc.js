// LINT_TAG 1B0B152711B6BE86CF5ECB6A37AC43A2F00C80571F69A22E3582E3AF0CCF6F55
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