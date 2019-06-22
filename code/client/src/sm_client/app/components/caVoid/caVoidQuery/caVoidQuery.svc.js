// LINT_TAG 7D49CA05D22CF637459937E0AE4C07C3B8D3BC7974622545EE1517D8E3CCF993
'use strict';
import $log from 'hlog';

class caVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getCaVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new caVoidQueryService(dataService);
    }
}

caVoidQueryService.factory.$inject = ['dataService'];
export default caVoidQueryService;