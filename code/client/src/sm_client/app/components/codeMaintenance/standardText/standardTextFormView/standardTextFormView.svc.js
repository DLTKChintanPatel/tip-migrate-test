// LINT_TAG 319DA4F2D8D392C545881702CFB850205A0A3777FDFB2D0504AE3E55C65E0CA3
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
