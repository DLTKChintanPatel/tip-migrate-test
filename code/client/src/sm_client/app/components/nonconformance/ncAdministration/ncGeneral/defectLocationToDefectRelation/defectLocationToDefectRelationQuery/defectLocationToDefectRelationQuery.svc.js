// LINT_TAG D758C848673AD4CBA255A2E473B404852162FEB4A7B15846D67BAB0BD2B0A945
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