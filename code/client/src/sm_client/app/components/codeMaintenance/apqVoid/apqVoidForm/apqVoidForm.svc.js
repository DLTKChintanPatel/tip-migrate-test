// LINT_TAG 1A19903FAA53992190A59214BDF6AA18598FB61B94F51790EB5497DD7B396816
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