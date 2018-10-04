// LINT_TAG 93CBEBE967CE3F88FDFF8040BBB744EEB41B4C30780AC0378F2F369D9D552EF
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
