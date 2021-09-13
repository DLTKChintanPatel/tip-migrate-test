// LINT_TAG 59001683B8662A2FA475F59B28C3F0F08AAABD6F0946E1F454383B0BCF7AF2C9
'use strict';

class changePriorityFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new changePriorityFormViewService( dataService );
    }
}

changePriorityFormViewService.factory.$inject = [ 'dataService' ];
export default changePriorityFormViewService;
