// LINT_TAG 7B3AD447C3A0FB94DAC458EF843DFD6DAB06EEF2B7313D6DBFB9B931D2B6F08F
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
