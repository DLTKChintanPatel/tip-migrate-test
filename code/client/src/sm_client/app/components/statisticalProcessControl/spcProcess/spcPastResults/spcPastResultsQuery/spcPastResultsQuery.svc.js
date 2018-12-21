// LINT_TAG 9F113B1506D504252D3EBAB52484CFD45C1D2E0AF590E2E7CA60D5EB9B4E9CB0
'use strict';

class SpcPastResultsQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    listSpcSubgroups(params) {
        return this.dataService.listSpcSubgroups(params).then(result => result.data);
    }

    listSpcPoints(params) {
        return this.dataService.listSpcPoints(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpcPastResultsQueryService(dataService);
    }
}

SpcPastResultsQueryService.factory.$inject = ['dataService'];
export default SpcPastResultsQueryService;
