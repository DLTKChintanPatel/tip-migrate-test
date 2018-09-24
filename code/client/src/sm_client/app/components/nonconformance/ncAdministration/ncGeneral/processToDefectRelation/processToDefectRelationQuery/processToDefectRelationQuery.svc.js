// LINT_TAG F5A5F762E9AA3FDEF2C76F7752EF52CE51408CCD1110EF296379761E7E9138E6
'use strict';
import $log from 'hlog';

class processToDefectRelationQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationQueryService(dataService);
    }
}

processToDefectRelationQueryService.factory.$inject = ['dataService'];
export default processToDefectRelationQueryService;