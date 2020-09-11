// LINT_TAG E88B8523D3A3F7B6DAD8A5CE130407D9CEF4B09D3DD947600A143E79A215C3A8

'use strict';

class apqListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new apqListService( dataService );
    }
}

apqListService.factory.$inject = [ 'dataService' ];
export default apqListService;
