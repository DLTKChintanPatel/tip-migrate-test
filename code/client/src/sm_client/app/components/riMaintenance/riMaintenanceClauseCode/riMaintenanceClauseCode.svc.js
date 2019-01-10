// LINT_TAG AA3E5C0D56FBAB49A7096B8FAC8DDE4F020E820F6A2F62731D8CD9884609AEB2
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

			
