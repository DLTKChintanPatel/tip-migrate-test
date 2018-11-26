// LINT_TAG EBE6FFF40781334098301C1C797A7F0D9ABB12F169BE3E1B486395EBE6EC3702
'use strict';

class dmTaskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new dmTaskCodeFormViewService( dataService );
    }
}

dmTaskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default dmTaskCodeFormViewService;