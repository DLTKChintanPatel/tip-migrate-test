// LINT_TAG AB4C92B7CE1D9FC15DFEDAC6B4CA230607C90162DCF40F8DD4AA0795A2D1A98
'use strict';

class IpSkipLotService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateIpSkipLot(params) {
        return this.dataService.saveOrUpdateIpSkipLot(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new IpSkipLotService( dataService );
    }
}

IpSkipLotService.factory.$inject = [ 'dataService' ];
export default IpSkipLotService;
