// LINT_TAG A0474511A9015209A6EC9F40FDC3EF35D1A183E7F8BC6EF0D84C337C4588EB1B
'use strict';

class factoryCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new factoryCodeQueryService( dataService );
    }
}

factoryCodeQueryService.factory.$inject = [ 'dataService' ];
export default factoryCodeQueryService;
