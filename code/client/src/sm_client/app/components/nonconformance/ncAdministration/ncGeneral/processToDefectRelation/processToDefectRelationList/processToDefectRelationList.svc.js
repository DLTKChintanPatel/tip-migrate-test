// LINT_TAG 1D0444C7625734BD57EBCEB0D80CA6B0947C1B3F5013AC289D7461D19C692853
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