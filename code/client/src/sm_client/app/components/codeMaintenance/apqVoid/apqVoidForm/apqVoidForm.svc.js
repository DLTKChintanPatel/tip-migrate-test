// LINT_TAG 2E5EB4DB6F2803841AFE717C44C5C052501929842AF89C75463E7A3F19ECA3EA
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