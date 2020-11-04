// LINT_TAG D461A73EDEADEAA3E1B88A5976C74EF6C08945638F85DA9381B14DA2FE34932E
'use strict';

class IpSkipLotService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateIpSkipLot(params) {
        return this.dataService.saveOrUpdateIpSkipLot(params).then(result => result.data);
    }

    getIpGlobalSetupParam(request) {
        return this.dataService.getIpGlobalSetupParam(request).then(result => result.data);
    }

    static factory ( dataService ) {
        return new IpSkipLotService( dataService );
    }
}

IpSkipLotService.factory.$inject = [ 'dataService' ];
export default IpSkipLotService;
