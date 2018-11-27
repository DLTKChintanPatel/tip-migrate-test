// LINT_TAG EE7EC778562B8B2587B4EBF72C4D0F5A07B8FEFA9981BE27CEC8DB4BC7A2636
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