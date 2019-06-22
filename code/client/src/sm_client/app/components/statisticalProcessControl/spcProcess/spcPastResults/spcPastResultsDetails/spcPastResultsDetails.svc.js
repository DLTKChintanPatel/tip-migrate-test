// LINT_TAG 2057AF5BC9A2D830B1015D54196F9145E2B8EB639FF87A483C3044ABFB476EBF
'use strict';

class SpcPastResultsDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    listSpcSetups(params) {
        return this.dataService.listSpcSetups(params).then(result => result.data);
    }

    listSpcSubgroups(params) {
        return this.dataService.listSpcSubgroups(params).then(result => result.data);
    }

    listSpcPoints(params) {
        return this.dataService.listSpcPoints(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpcPastResultsDetailsService(dataService);
    }
}

SpcPastResultsDetailsService.factory.$inject = ['dataService'];
export default SpcPastResultsDetailsService;
