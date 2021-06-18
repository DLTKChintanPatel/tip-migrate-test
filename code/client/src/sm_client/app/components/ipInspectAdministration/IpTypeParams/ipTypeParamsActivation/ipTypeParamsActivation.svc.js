// LINT_TAG 9732F2B06E54E9803881AF91F1F6347D56109C0087B8E9F237E3CDB8C24D0F3B
'use strict';

class ipTypeParamsActivationService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new ipTypeParamsActivationService( dataService );
    }
}

ipTypeParamsActivationService.factory.$inject = [ 'dataService' ];
export default ipTypeParamsActivationService;
