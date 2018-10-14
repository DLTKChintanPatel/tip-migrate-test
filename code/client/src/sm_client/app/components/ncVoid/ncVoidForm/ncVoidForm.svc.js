'use strict';
import $log from 'hlog';

class ncVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidNonconform(params) {
        return this.dataService.voidNonconformance(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ncVoidFormService(dataService);
    }
}

ncVoidFormService.factory.$inject = ['dataService'];
export default ncVoidFormService;