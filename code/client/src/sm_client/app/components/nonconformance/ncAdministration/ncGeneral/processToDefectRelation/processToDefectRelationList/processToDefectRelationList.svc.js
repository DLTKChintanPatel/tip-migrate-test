// LINT_TAG 6B79D10CD08BCFABD6C1AC4CEA60FDEB4895CDD3814404754CE169BFC43447E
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