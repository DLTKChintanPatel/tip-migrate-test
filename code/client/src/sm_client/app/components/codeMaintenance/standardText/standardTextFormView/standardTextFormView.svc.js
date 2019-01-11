// LINT_TAG B7E804B14F86FEA54F1776CC0ABF8523BC5BD261BD29D958C18845F4016AB56C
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
