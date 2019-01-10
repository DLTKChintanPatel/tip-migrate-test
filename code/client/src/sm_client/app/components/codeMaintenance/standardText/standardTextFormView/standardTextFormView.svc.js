// LINT_TAG 2087F433AA1C5E025ECD1AFFB572998FC58D6D097E6578632EAC8844CB373092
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
