// LINT_TAG C8C147E5C080BA240CAD34393A9EC820E622F2DB0BBEFFBF0CD5D05458F158D
'use strict';

class SpcPastResultsDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getSpcSetup(params) {
        return this.dataService.getSpcSetup(params).then(result => result.data);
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

SpcPastResultsDetailsService.factory.$inject = [ 'dataService' ];
export default SpcPastResultsDetailsService;
