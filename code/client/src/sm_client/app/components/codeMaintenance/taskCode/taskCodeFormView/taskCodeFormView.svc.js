// LINT_TAG EBE6FFF40781334098301C1C797A7F0D9ABB12F169BE3E1B486395EBE6EC3702
'use strict';

class taskCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new taskCodeFormViewService( dataService );
    }
}

taskCodeFormViewService.factory.$inject = [ 'dataService' ];
export default taskCodeFormViewService;