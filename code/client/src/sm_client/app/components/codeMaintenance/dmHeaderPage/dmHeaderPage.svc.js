// LINT_TAG B0FCB3B2E68347DAC226350A2667A6D8D8BEA01797E735F92DC1AE369613AAA2
'use strict';

class DmHeaderPageService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    deleteDmHeaderPage(params) {
        return this.dataService.deleteDmHeaderPage(params).then(result => result.data);
    }

    updateSaveDmHeaderPage(params) {
        return this.dataService.saveUpdateDmHeaderPage(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DmHeaderPageService(dataService);
    }
}

DmHeaderPageService.factory.$inject = ['dataService'];
export default DmHeaderPageService;


