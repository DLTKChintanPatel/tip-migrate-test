// LINT_TAG 2E7CA7ACB617DEEA4A45337841B48EEFF0486DB64EEA49716D864EBED0FC4DC9
'use strict';
import $log from 'hlog';

class RiMaintenanceClauseCodeRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new RiMaintenanceClauseCodeRelationService(dataService);
    }
}

RiMaintenanceClauseCodeRelationService.factory.$inject = ['dataService'];
export default RiMaintenanceClauseCodeRelationService;

			
