// LINT_TAG D0B5A78E3B4538B1B0C455DFB4B21AD8773269CA196F86920CFC5267CBE11106
'use strict';

class RiCriteriaStatusQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCriteriaStatusList(params) {
        return new Promise((resolve, reject) => {
            resolve({riCriteriaStatusList:[
                {model:"sdfsfd"},
                {model:"ABCD"},
                {model:"EFGH"},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiCriteriaStatusQueryService( dataService );
    }
}

RiCriteriaStatusQueryService.factory.$inject = [ 'dataService' ];
export default RiCriteriaStatusQueryService;