// LINT_TAG 34148E0F780505954489B4EDFC3A31EF38E6F6B45F4862ED4066F1A9A1AEECE6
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