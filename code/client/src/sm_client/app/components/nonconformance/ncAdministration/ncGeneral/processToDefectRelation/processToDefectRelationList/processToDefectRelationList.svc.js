// LINT_TAG FCB0A2624298B10935CCD7A2ADF46789697C6FBD8B6D03DC41E10FEC15FCFAEE
'use strict';
import $log from 'hlog';

class processToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationListService(dataService);
    }
}

processToDefectRelationListService.factory.$inject = ['dataService'];
export default processToDefectRelationListService;