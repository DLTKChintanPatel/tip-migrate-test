// LINT_TAG 530E63A23954D27D2AECC2160E3B905D1116F8F5E9CBC7E392BB4BB5F76040CE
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
