// LINT_TAG B133E9F7DD25268A1DC000772E17CC16FD2E5AB4B2882BCAD60FFB006581CDD3
'use strict';

class dispositionCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dispositionCodeFormViewService( dataService );
    }
}

dispositionCodeFormViewService.factory.$inject = [ 'dataService' ];
export default dispositionCodeFormViewService;
