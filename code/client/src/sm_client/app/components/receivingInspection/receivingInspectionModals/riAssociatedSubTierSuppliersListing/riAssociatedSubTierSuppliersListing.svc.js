// LINT_TAG 62E8FE1C7B4E0811940288DB3DFBA7DD605A1B23B25A518A33249D7F30F19B2D
'use strict';

class RIAssociatedSubTierSuppliersListingService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new RIAssociatedSubTierSuppliersListingService(dataService);
    }
}

RIAssociatedSubTierSuppliersListingService.factory.$inject = [ 'dataService' ];
export default RIAssociatedSubTierSuppliersListingService;