// LINT_TAG 9D28995BC0E642DA081270A81B40F379494C4464267D5ADED20611D3C3435E06
'use strict';

class IpSkipLotFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getIpSkipLotAuditTrail(request) {
        return this.dataService.getIpSkipLotAuditTrail(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new IpSkipLotFormViewService( dataService );
    }
}

IpSkipLotFormViewService.factory.$inject = [ 'dataService' ];

export default IpSkipLotFormViewService;