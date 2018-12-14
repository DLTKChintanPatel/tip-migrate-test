// LINT_TAG 2D4FC42C8631C9A0A821031E36E86BE7AE97264519485105F1ECC07E4DC68037
'use strict';

class SpcPastResultsQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPastResultsList(params) {
        return this.dataService.listSpcSubgroups(params).then(result => result.data);
    }

    static factory(dataService) {
        return new SpcPastResultsQueryService(dataService);
    }
}

SpcPastResultsQueryService.factory.$inject = ['dataService'];
export default SpcPastResultsQueryService;
