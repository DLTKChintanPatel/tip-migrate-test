// LINT_TAG D31DEAA7982327EF87F1B6DBF4F2F7F0A203B4D3A8548FE445CDFD88FB0BF354
'use strict';

class processCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeFormViewService( dataService );
    }
}

processCodeFormViewService.factory.$inject = [ 'dataService' ];
export default processCodeFormViewService;
