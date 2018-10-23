// LINT_TAG 7C8F783F06B23A43FDDD1A3E59128E85A363E7FE8A3D91623BE5E55B59A45CA9
'use strict';

class commodityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeFormViewService( dataService );
    }
}

commodityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default commodityCodeFormViewService;
