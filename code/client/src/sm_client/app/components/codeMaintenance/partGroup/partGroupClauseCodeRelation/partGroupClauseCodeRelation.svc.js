// LINT_TAG 29F6A4E4BCCCC6A81B2030A2915BD733BEBF8C2F6928E81E04F036CD99B87852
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

			
