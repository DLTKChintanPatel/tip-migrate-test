// LINT_TAG B9F6297D9D6ADC7557C0355A8AD8F27BC6B79732E9C5296EB5A404B4A40F2CCE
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