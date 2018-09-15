// LINT_TAG 7A09233C49A6343C6375E197593B4A7EA07F7CD761C2973B5DBE5F7D123E1F9B
'use strict';
import $log from 'hlog';

class defectLocationToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new defectLocationToDefectRelationQueryService(dataService);
    }
}

defectLocationToDefectRelationQueryService.factory.$inject = ['dataService'];
export default defectLocationToDefectRelationQueryService;