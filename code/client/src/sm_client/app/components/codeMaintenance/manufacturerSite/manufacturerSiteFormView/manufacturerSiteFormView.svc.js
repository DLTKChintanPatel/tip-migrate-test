// LINT_TAG 5B9BB1D9C3BDAE8142B9565C897EDF879AEA73E5CE856BB6118CAC7D4984BFB7
'use strict';

class ManufacturerSiteFormViewService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new ManufacturerSiteFormViewService(dataService);
    }
}

ManufacturerSiteFormViewService.factory.$inject = ['dataService'];
export default ManufacturerSiteFormViewService;
