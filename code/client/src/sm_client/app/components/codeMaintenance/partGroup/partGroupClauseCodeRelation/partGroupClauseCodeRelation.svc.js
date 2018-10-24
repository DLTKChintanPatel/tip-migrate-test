// LINT_TAG CE0335ACCDD1A4AE1419998F07DFF7BF1DE799FC2852B456C83DFAF8800C5CA2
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

			
