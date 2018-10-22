// LINT_TAG C89E7D74CD509984BF54116BC9B1B9643F93F478816CA91AD6E0B037BC67E0F3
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

			
