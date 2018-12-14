// LINT_TAG AEE71B22939B597751570FB85A00C169CDA5CBAE06E733D4CE173337E24CDC50
'use strict';

class SpcPastResultsQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getPastResultsList(params) {
        return new Promise((resolve, reject) => {
            resolve({
                pastResultList:[
                {spcPastResults:"sdfsfd"},
                {spcPastResults:"ABCD"},
                {spcPastResults:"EFGH"},
            ]})});
    }

    static factory(dataService) {
        return new SpcPastResultsQueryService(dataService);
    }
}

SpcPastResultsQueryService.factory.$inject = ['dataService'];
export default SpcPastResultsQueryService;
