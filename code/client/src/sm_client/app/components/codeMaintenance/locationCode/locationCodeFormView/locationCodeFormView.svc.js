// LINT_TAG 11CCE9BFDDD8F51240827480CB32B8700C58520096659A4F917897827954206D
'use strict';

class locationCodeFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeFormViewService( dataService );
    }
}

locationCodeFormViewService.factory.$inject = [ 'dataService' ];
export default locationCodeFormViewService;
