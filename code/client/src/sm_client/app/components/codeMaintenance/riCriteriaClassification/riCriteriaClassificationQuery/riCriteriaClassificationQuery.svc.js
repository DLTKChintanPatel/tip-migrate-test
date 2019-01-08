// LINT_TAG DAE23691AF18681FACA72865796EDE0262037E0E972D18A89DEA4910539D6934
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