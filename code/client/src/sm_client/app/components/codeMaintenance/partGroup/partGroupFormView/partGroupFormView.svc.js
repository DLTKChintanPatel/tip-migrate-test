// LINT_TAG A0C417AEACA9F8B9B25E18B72DCB9B44F5CFAD7111F4F70D6892145BF214B72F
'use strict';

class partGroupFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new partGroupFormViewService( dataService );
    }
}

partGroupFormViewService.factory.$inject = [ 'dataService' ];
export default partGroupFormViewService;
