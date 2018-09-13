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