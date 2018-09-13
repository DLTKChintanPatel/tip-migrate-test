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