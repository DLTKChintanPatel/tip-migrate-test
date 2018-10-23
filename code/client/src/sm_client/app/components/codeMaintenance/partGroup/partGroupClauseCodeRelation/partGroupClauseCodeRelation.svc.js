// LINT_TAG E05E6CCD7BA10BD4595F7F65B98628CBCAEBF02B75CBBCA89288731F58D31502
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

			
