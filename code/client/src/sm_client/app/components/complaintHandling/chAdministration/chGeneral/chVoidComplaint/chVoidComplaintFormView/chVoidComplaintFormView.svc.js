// LINT_TAG BED51CDE625D279209E14B999B40FF83BD4133C21AE8B9E9220D900DBBE21710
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
