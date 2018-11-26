// LINT_TAG CA65A582916975571C07C1F3FFDE8D197E4C9BDF72D2D36F065F811C0942EAD
'use strict';

class industrialSecurityClassificationListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new industrialSecurityClassificationListService( dataService );
    }
}

industrialSecurityClassificationListService.factory.$inject = [ 'dataService' ];
export default industrialSecurityClassificationListService;
