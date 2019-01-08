// LINT_TAG 4861D8EDC731413D394D077A9B5BA0643D02BB6AE8E02590B70F99C033A829C2
'use strict';

class RiCriteriaClassificationFormViewService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new RiCriteriaClassificationFormViewService( dataService );
    }
}

RiCriteriaClassificationFormViewService.factory.$inject = [ 'dataService' ];
export default RiCriteriaClassificationFormViewService;
