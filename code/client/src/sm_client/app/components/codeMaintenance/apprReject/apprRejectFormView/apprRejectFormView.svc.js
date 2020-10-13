// LINT_TAG E07BAEC8B22CD580B58616A59A84B475891B123BDE7551AFFB61F9E335CFB95A
'use strict';

class apprRejectFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new apprRejectFormViewService( dataService );
    }
}

apprRejectFormViewService.factory.$inject = [ 'dataService' ];
export default apprRejectFormViewService;