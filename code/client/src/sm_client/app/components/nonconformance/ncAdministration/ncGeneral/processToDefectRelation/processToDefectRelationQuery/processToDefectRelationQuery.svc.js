// LINT_TAG BD5D73E3A7D47309B30DD1A97F6CF1CAE4197DF799B02D44280AF5D02C5A0B03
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