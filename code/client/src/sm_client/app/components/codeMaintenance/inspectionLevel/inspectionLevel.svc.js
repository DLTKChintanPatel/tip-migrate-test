// LINT_TAG 6A1C09CCBD172F832FA4046E1053E3104F931A885A8B4B6FEAC2DF56D9EF1E76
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