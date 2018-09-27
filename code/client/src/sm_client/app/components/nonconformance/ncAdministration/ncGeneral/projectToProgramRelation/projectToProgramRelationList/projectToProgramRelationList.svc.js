// LINT_TAG 71C350853AE7902BB7FC158EEC0162038D3CE620152F02A47C1C90E7E3D8ED1C
'use strict';
import $log from 'hlog';

class projectToProgramRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new projectToProgramRelationListService(dataService);
    }
}

projectToProgramRelationListService.factory.$inject = ['dataService'];
export default projectToProgramRelationListService;