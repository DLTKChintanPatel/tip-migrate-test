// LINT_TAG 3A4FC146A04DE6F1365506FEE6A4031092A2725A18CB665632127A23A11C4D56
'use strict';

class InspectionLevelService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    saveOrUpdateRecord(params) {
        return this.dataService.saveOrUpdateInspectionLevel(params).then(result => result.data);
    }
    
    static factory ( dataService ) {
        return new InspectionLevelService( dataService );
    }
}

InspectionLevelService.factory.$inject = [ 'dataService' ];
export default InspectionLevelService;