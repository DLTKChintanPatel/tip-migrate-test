// LINT_TAG 5799CD443FD6865182240624B442645F2923FDF9D4D4CB8A965A76C252EC0A37
'use strict';

class IpSkipLotService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IpSkipLotService( dataService );
    }
}

IpSkipLotService.factory.$inject = [ 'dataService' ];
export default IpSkipLotService;
