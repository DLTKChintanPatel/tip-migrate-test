// LINT_TAG BB2969EB76F38C1DAADC6B22CCEFEEF35D317083DC994945D0D8E0D96AF0CDB7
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
