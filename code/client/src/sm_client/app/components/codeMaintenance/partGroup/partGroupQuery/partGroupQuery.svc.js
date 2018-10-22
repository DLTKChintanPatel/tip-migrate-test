// LINT_TAG E7B59D3DD0C37663C0DCD8F37DFFBD55B306D37C08109F1D7475F9EC0580D401
'use strict';

class partGroupQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupQueryService( dataService );
    }
}

partGroupQueryService.factory.$inject = [ 'dataService' ];
export default partGroupQueryService;
