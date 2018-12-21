// LINT_TAG DCDBA6A86691F846B2CE9F7CA63745CF0C29E1E86CDB05AFEE1C2BF6F2B2BF24
'use strict';

class SpcPastResultsService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new SpcPastResultsService( dataService );
    }
}

SpcPastResultsService.factory.$inject = [ 'dataService' ];
export default SpcPastResultsService;
