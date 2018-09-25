// LINT_TAG 5A9E86FE28EC596F6425C4E6B6C787CA1CBF1C89474C5DBEF37FF917E72D3E95
'use strict';
import $log from 'hlog';

class processToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new processToDefectRelationListService(dataService);
    }
}

processToDefectRelationListService.factory.$inject = ['dataService'];
export default processToDefectRelationListService;