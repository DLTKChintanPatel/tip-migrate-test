// LINT_TAG 423DC8BE1836F4FB616A2FC669427B3116336C701793DF75D62C38E4FC32B5B3
'use strict';

class IpSkipLotFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new IpSkipLotFormViewService( dataService );
    }
}

IpSkipLotFormViewService.factory.$inject = [ 'dataService' ];

export default IpSkipLotFormViewService;