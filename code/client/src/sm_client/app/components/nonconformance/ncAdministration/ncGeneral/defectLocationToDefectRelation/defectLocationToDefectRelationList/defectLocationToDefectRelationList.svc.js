// LINT_TAG 4EB2E7B0A405D6F80F164807BB5B4AF543BD9AA8D4EC6B914466FF3D16989804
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