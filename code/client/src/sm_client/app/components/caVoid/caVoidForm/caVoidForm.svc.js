// LINT_TAG EE006049BA09961F36D4AB1707EC4A1E8419D862A8E76ED0A738EC0EE99B1DFD
'use strict';
import $log from 'hlog';

class caVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidCorrectiveAction(params) {
        return this.dataService.voidCorrectiveAction(params).then(result => result.data);
    }

    static factory (dataService) {
        return new caVoidFormService(dataService);
    }
}

caVoidFormService.factory.$inject = ['dataService'];
export default caVoidFormService;