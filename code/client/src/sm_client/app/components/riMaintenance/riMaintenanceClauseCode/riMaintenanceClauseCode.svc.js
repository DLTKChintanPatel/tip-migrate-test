// LINT_TAG 50BF42DDBCF4D5AB35E98CBE002DF1BD62BFBC14B63175F08A9B5E0BB5C79247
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

			
