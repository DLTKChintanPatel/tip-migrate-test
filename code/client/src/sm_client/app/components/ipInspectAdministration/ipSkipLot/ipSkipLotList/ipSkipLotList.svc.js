// LINT_TAG 64EC86D1BF9193FE485C7CDA456ABDDEC3ED9A7D68CDD1ABB40E8CF2C8D5FFFB
'use strict';

class IpSkipLotListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IpSkipLotListService( dataService );
    }
}

IpSkipLotListService.factory.$inject = [ 'dataService' ];

export default IpSkipLotListService;