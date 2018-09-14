// LINT_TAG FBC1856678BEAFDA3A6B1C8B63D50288721D48E6E15DEE2AE053342EFE6AE249
'use strict';
import $log from 'hlog';

class defectLocationToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new defectLocationToDefectRelationListService(dataService);
    }
}

defectLocationToDefectRelationListService.factory.$inject = ['dataService'];
export default defectLocationToDefectRelationListService;