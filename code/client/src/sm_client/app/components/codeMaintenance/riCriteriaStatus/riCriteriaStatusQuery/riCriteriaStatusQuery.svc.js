// LINT_TAG 6A19F458996E9796116A19625DCF86373FAA4B1300EC081DD3156FD74ADE2C57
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