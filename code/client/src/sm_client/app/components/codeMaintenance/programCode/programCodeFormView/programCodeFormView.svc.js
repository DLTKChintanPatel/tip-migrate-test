// LINT_TAG 21DA41E7DD934F4BB6B258CB3094C31FB2F4EB0C06728A3D39FEA20774BFC3A0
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
