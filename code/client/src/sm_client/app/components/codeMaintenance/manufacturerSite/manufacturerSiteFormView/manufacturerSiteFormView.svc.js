// LINT_TAG D79779AAD97251AF9C435924F98296A7D6924402E65AAFBA2569567C03C2D14E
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
