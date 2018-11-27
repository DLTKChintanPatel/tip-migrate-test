// LINT_TAG 54AE851FF9F6C09847CE1027947AD3A80F20EFD90157684707C119D1727E8F82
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
