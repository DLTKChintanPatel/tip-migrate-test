// LINT_TAG 68042F190495B7D8F1612011A4162FCD7A4ED4E1160FFD93D3FF43AF28FCF52D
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
