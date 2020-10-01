// LINT_TAG D405D435029BB2E26B8D7972B27832A73B9055DDFB56DF4BA4E6EF0BC753B459
'use strict';

class apprRejectListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new apprRejectListService( dataService );
    }
}

apprRejectListService.factory.$inject = [ 'dataService' ];
export default apprRejectListService;