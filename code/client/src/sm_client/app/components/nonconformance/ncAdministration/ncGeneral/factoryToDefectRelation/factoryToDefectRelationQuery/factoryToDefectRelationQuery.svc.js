// LINT_TAG FCBAE4ED5B4CC9264C2462DCF96F4593AA33139C8896E90C52D9F222049E8C08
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