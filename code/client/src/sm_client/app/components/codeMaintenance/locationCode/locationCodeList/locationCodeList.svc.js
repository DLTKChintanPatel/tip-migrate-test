// LINT_TAG 4E96A0830E2B66023D60B189A46518C3D842423C0645DD0F779D68AD53AA21D
'use strict';

class locationCodeListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new locationCodeListService( dataService );
    }
}

locationCodeListService.factory.$inject = [ 'dataService' ];
export default locationCodeListService;
