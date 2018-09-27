// LINT_TAG EA685F046E64AC4B5AB801A07A5D0D5E3E3D3B197C4DA9CA3CBC3CCD4D8E8C68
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