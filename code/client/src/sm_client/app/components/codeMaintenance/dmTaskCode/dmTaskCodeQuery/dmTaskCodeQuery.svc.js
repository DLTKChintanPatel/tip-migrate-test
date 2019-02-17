// LINT_TAG E4F6737D1D73B39CF5840292699BF944319B69A696AEB057CEDE445A96E7147E
'use strict';

class dmTaskCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getDMTaskCode(params) {
        return this.dataService.getDMTaskCode(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new dmTaskCodeQueryService( dataService );
    }
}

dmTaskCodeQueryService.factory.$inject = [ 'dataService' ];
export default dmTaskCodeQueryService;