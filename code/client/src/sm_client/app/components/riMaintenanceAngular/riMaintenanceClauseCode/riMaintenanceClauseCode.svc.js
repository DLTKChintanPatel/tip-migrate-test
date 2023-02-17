// LINT_TAG C200C1E527DAB534A39AA63208194F8887932D363845420030D1D6E34A4C5C99
'use strict';
import $log from 'hlog';

class RiMaintenanceClauseCodeRelationService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new RiMaintenanceClauseCodeRelationService(dataService);
    }
}

RiMaintenanceClauseCodeRelationService.factory.$inject = [ 'dataService' ];
export default RiMaintenanceClauseCodeRelationService;

