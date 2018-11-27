// LINT_TAG 83D2B7E0439CF9D741146392569AA0B5D14BAEA36E30142AFC60776295DDF51
'use strict';

class intervalTypeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new intervalTypeFormViewService( dataService );
    }
}

intervalTypeFormViewService.factory.$inject = [ 'dataService' ];
export default intervalTypeFormViewService;
