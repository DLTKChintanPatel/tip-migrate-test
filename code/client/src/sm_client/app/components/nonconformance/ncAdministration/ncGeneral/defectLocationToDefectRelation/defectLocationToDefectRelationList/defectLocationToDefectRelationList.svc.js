// LINT_TAG C47618A6460409B60CA8F598A3D383B32E87BC97629FD19A4741FB7D68D12CA2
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