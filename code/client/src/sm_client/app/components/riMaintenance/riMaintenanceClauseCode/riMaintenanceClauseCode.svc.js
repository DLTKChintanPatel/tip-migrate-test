// LINT_TAG E0AF1D90AEE602A29CE4BF074C8319FD6EC737276024F0C1291C8A005DB6D7EC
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

			
