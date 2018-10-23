// LINT_TAG BAC9920498E5916C2792F213AB61E45FC9302ACF5BFB3385140142CD8EA36AB4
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
