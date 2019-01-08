// LINT_TAG BEE7F08E2ACB174DFA025FEC9D855932CBDBCF0B04CA45B7C75DDDC128061272
'use strict';

class CriteriaStatusQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCriteriaStatusList(params) {
        return this.dataService.getCriteriaStatusList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new CriteriaStatusQueryService( dataService );
    }
}

CriteriaStatusQueryService.factory.$inject = [ 'dataService' ];
export default CriteriaStatusQueryService;