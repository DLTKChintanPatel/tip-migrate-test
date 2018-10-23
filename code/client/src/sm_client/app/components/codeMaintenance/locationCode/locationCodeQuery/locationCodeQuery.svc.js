// LINT_TAG 2796FE6AD7AC8244564C24B2B6DC2DDDCCFA57DD71EFE77B37615472FA60A783
'use strict';

class locationCodeQueryService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeQueryService( dataService );
    }
}

locationCodeQueryService.factory.$inject = [ 'dataService' ];
export default locationCodeQueryService;
