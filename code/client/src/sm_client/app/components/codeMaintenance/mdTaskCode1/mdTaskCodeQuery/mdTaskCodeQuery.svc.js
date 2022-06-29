// LINT_TAG E4F6737D1D73B39CF5840292699BF944319B69A696AEB057CEDE445A96E7147E
'use strict';

class mdTaskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getMDTaskCode(params) {
        return this.dataService.getMDTaskCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new mdTaskCodeQueryService( dataService );
    }
}

mdTaskCodeQueryService.factory.$inject = [ 'dataService' ];
export default mdTaskCodeQueryService;