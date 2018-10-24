// LINT_TAG 328C3359523F5A05682D5F3475F4DB68464866D9D868BE0F0893A733A679AC15
'use strict';

class partGroupListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupListService( dataService );
    }
}

partGroupListService.factory.$inject = [ 'dataService' ];
export default partGroupListService;
