// LINT_TAG 59001683B8662A2FA475F59B28C3F0F08AAABD6F0946E1F454383B0BCF7AF2C9
'use strict';

class changeClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new changeClassificationFormViewService( dataService );
    }
}

changeClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default changeClassificationFormViewService;
