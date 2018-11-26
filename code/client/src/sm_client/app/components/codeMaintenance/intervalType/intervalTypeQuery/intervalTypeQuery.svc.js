// LINT_TAG 1636AB600E5ED735F7572E5AA1B5201CAFE68E1789C0881A3E6B05886293D06
'use strict';

class intervalTypeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeQueryService( dataService );
    }
}

intervalTypeQueryService.factory.$inject = [ 'dataService' ];
export default intervalTypeQueryService;
