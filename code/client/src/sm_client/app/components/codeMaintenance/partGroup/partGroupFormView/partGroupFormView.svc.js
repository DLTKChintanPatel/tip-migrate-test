// LINT_TAG 47F8CA544E111698D40D3B2FE059916086EBC8BF297D9655F5C15F2184818C2B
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
