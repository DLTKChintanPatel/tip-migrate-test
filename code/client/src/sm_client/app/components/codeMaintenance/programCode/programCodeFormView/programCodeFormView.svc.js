// LINT_TAG 7712F2736A4AF6F8788641D546F40DA82608E2F9D04D24796E5302B9E5E3594B
'use strict';

class programCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new programCodeFormViewService( dataService );
    }
}

programCodeFormViewService.factory.$inject = [ 'dataService' ];
export default programCodeFormViewService;
