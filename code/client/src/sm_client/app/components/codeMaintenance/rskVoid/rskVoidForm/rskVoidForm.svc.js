// LINT_TAG 1A19903FAA53992190A59214BDF6AA18598FB61B94F51790EB5497DD7B396816
'use strict';
import $log from 'hlog';

class rskVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidRsk(params) {
        return this.dataService.voidRsk(params).then(result => result.data);
    }

    static factory (dataService) {
        return new rskVoidFormService(dataService);
    }
}

rskVoidFormService.factory.$inject = [ 'dataService' ];
export default rskVoidFormService;