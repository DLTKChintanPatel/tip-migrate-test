// LINT_TAG 6A5D4A7F9578008544DE76B6F5457F45D6AD0187DB78BDBE2A47DC40C0D54762
'use strict';

class ChVoidComplaintFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    chVoidChIdentificationStatus(params) {
        return this.dataService.chVoidChIdentificationStatus(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ChVoidComplaintFormViewService(dataService);
    }
}

ChVoidComplaintFormViewService.factory.$inject = ['dataService'];
export default ChVoidComplaintFormViewService;
