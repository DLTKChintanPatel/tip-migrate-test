// LINT_TAG 7B85E1E7B7F633D013B3ED3C473C5B1CC83C38646E9294C3D51BAF19A8572533
'use strict';

class SpcPastResultsDetailsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    listSpcSetups(params) {
        return this.dataService.listSpcSetups(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpcPastResultsDetailsService(dataService);
    }
}

SpcPastResultsDetailsService.factory.$inject = ['dataService'];
export default SpcPastResultsDetailsService;
