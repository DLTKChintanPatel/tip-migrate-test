// LINT_TAG FC075B0284C38CDB2987A742EAB77D8E69E839C36AD9B943E01B564B1CE52C77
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