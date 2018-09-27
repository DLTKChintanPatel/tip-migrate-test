// LINT_TAG C0F44E7C33B608C2043864C9BB4C8C69A0B3A03DE9BFFA0E1411FE84203DFF07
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