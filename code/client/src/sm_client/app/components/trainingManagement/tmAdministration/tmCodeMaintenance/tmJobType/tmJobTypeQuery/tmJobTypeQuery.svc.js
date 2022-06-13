// LINT_TAG A08DB1E4CBDD7AC6BE778417BD668C207DD03D86DD582A0AAA5AA738A1389DE0
'use strict';

class mdCategoryQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new mdCategoryQueryService( dataService );
    }
}

mdCategoryQueryService.factory.$inject = [ 'dataService' ];
export default mdCategoryQueryService;