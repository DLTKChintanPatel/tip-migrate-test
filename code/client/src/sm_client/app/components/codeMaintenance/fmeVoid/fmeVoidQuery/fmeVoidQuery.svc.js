// LINT_TAG 4B32404A06B82DBA192798FEF3C419BF02A7654209FD7704DF868D2DF3331E60
'use strict';
import $log from 'hlog';

class fmeVoidQueryService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    runQuery(params) {
        return this.dataService.getFmeVoidList(params).then(result => result.data);
    }

    static factory (dataService) {
        return new fmeVoidQueryService(dataService);
    }
}

fmeVoidQueryService.factory.$inject = [ 'dataService' ];
export default fmeVoidQueryService;