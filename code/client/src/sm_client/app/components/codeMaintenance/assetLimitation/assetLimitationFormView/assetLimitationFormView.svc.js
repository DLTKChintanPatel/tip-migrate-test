// LINT_TAG 8135AE98544A3C87EC275DF20EB218936D1E12C1E413E96C527AD539C90BCD0A
'use strict';

class assetLimitationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetLimitationFormViewService( dataService );
    }
}

assetLimitationFormViewService.factory.$inject = [ 'dataService' ];
export default assetLimitationFormViewService;
