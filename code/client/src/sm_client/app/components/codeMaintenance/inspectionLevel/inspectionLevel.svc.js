// LINT_TAG E017FA74403159EEA940E2910D24E962A44426E70E3CA0C0E9C3B79E45D15FAF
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