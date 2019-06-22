// LINT_TAG 6A541A46D36FE801DCA90C22D5E90AC1C8E64B0393A674504300F848314F346B
'use strict';

class commodityCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeFormViewService( dataService );
    }
}

commodityCodeFormViewService.factory.$inject = [ 'dataService' ];
export default commodityCodeFormViewService;
