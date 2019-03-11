// LINT_TAG 1B07E745C1137B077C60BEFB6181D7FDFA37896C07CA976FE8EA9B4DF2432A88
'use strict';

class snParamsTestInspectionService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    static factory ( dataService ) {
        return new snParamsTestInspectionService( dataService );
    }
}

snParamsTestInspectionService.factory.$inject = [ 'dataService' ];
export default snParamsTestInspectionService;
