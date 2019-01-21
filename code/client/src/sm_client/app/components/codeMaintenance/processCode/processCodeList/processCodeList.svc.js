// LINT_TAG 4B209620C49C346F3AC5CA46DB630EB8181B66A2CB99381008930AFB8823F56D
'use strict';

class processCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new processCodeListService( dataService );
    }
}

processCodeListService.factory.$inject = [ 'dataService' ];
export default processCodeListService;