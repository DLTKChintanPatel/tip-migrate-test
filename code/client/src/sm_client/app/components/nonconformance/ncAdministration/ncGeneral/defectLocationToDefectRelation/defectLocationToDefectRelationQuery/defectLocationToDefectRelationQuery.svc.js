// LINT_TAG 9A8546A69AE0F209125B9C3B67C4EA10B7DB7A3863265809CE723D88C0869907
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