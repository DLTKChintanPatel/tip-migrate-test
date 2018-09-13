// LINT_TAG DDD63AF2B3B77FF8B3F77DC3938C8D1E12C7ABBADD991680B01CDF61E5665F31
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