// LINT_TAG 3829E7DFE0361381774B7B0AE2E30DA2D96DD11F3D60C1496BCCBA1B05A204DE
'use strict';
import $log from 'hlog';

class factoryToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDefectRelationQueryService(dataService);
    }
}

factoryToDefectRelationQueryService.factory.$inject = ['dataService'];
export default factoryToDefectRelationQueryService;