// LINT_TAG DF03A8D6750B6426F00BF3E65BD81AE3D1E93BFD15BDFE7E9C18D92690569FF0
'use strict';

class commodityCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new commodityCodeQueryService( dataService );
    }
}

commodityCodeQueryService.factory.$inject = [ 'dataService' ];
export default commodityCodeQueryService;
