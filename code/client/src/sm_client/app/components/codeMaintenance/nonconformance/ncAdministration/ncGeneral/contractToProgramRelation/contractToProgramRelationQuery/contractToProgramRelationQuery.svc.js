// LINT_TAG 84355361FD6A53DF82DBB3E376275B2D1A91BF05922419E3F1FF13C1A62271BA
'use strict';
import $log from 'hlog';

class contractToProgramRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new contractToProgramRelationQueryService(dataService);
    }
}

contractToProgramRelationQueryService.factory.$inject = ['dataService'];
export default contractToProgramRelationQueryService;