// LINT_TAG 5BDB6A67C37496E2D709E1E5951FD708B3726213C06C7BDDF1C7189CDA3990C0
'use strict';

class StandardTextFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new StandardTextFormViewService( dataService );
    }
}

StandardTextFormViewService.factory.$inject = [ 'dataService' ];
export default StandardTextFormViewService;
