// LINT_TAG 5971A8CF709EA663468BD7E6D14A82B8D890FD2F596D1E9DB0250DF82777F724
'use strict';

class assetLimitationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new assetLimitationListService( dataService );
    }
}

assetLimitationListService.factory.$inject = [ 'dataService' ];
export default assetLimitationListService;
