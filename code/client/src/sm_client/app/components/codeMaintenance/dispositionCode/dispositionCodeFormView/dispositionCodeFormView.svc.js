// LINT_TAG CEA6C7E79CB992097E1DCB95339C79FC61D5C87A369700C68A8065AA6C19DC73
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
