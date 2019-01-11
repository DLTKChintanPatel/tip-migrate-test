// LINT_TAG 57AA791F9B7B939E88B55A2E8F9FD67EFBC294D9C90DA9E7355C6DBC6535846A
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