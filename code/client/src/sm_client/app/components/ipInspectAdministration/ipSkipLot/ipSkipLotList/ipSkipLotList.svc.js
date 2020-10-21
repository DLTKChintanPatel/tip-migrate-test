// LINT_TAG 42CCCBE4175AC87B1CF31D26451726FE44AE92C58E68E6E506DCC7CE4F7C4AD4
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