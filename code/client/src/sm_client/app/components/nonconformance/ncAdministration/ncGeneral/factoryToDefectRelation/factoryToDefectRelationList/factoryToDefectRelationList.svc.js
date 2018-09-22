// LINT_TAG DEC78BD1D5798D0FD2C64407FAD0D2A2D0BB9FBFFD62C3365105B8D9AC7364D3
'use strict';
import $log from 'hlog';

class factoryToDefectRelationListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new factoryToDefectRelationListService(dataService);
    }
}

factoryToDefectRelationListService.factory.$inject = ['dataService'];
export default factoryToDefectRelationListService;