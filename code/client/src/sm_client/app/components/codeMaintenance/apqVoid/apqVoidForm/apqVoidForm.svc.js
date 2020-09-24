// LINT_TAG F0EA4180C9AF402EE11D3BB71B4C0448440BB3EC6A900EEB60B412480CCC80B4
'use strict';
import $log from 'hlog';

class apqVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidApq(params) {
        return this.dataService.voidApq(params).then(result => result.data);
    }

    static factory (dataService) {
        return new apqVoidFormService(dataService);
    }
}

apqVoidFormService.factory.$inject = [ 'dataService' ];
export default apqVoidFormService;