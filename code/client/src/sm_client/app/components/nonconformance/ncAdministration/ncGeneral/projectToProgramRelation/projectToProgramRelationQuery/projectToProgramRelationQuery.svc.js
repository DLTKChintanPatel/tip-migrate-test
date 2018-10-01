// LINT_TAG A96724F93C7E48A59F818993F138DCE5FCC52A7E155E984CDBA2E5F439AF0E9E
'use strict';
import $log from 'hlog';

class projectToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationQueryService(dataService);
    }
}

projectToProgramRelationQueryService.factory.$inject = ['dataService'];
export default projectToProgramRelationQueryService;