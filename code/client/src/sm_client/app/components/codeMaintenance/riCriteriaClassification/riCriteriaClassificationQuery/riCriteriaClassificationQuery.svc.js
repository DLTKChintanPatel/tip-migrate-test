// LINT_TAG 282D49A928D79121E8F064E49C00BAC405D52897465C6796172721E17DE1B0E9
'use strict';

class RiCriteriaClassificationQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getRiCriteriaClassificationList(params) {
        return new Promise((resolve, reject) => {
            resolve({riCriteriaClassificationList:[
                {model:"sdfsfd"},
                {model:"ABCD"},
                {model:"EFGH"},
            ]});
        });
    }

    static factory ( dataService ) {
        return new RiCriteriaClassificationQueryService( dataService );
    }
}

RiCriteriaClassificationQueryService.factory.$inject = [ 'dataService' ];
export default RiCriteriaClassificationQueryService;