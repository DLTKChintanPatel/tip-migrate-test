// LINT_TAG 461502AFBA63B4FB4B45CFDC8791F8BBDC1231D0CCDABA2F3B36422E93CA4A08
'use strict';
import $log from 'hlog';

class PartGroupClauseCodeRelationService
{
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new PartGroupClauseCodeRelationService(dataService);
    }
}

PartGroupClauseCodeRelationService.factory.$inject = ['dataService'];
export default PartGroupClauseCodeRelationService;

			
