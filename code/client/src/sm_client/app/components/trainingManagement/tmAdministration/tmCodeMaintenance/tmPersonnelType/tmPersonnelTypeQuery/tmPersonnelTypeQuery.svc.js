// LINT_TAG 693BECE3BE5C1B534DF571195DCBC8074B66AE34EA506188CDD86A97C45FDB4D
'use strict';

class tmPersonnelTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new tmPersonnelTypeQueryService( dataService );
    }
}

tmPersonnelTypeQueryService.factory.$inject = [ 'dataService' ];
export default tmPersonnelTypeQueryService;