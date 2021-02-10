// LINT_TAG 1345085E7876ECC384BB30DEF475068787A8E1A9F15FD2897EEF02F872667E31
'use strict';
import $log from 'hlog';

class ncVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidNonconform(params) {
        return this.dataService.voidNonconformance(params).then(result => result.data);
    }

    getNcType(params) {
        return this.dataService.nonconformanceGetNcType(params).then(result => result.data);
    }

    static factory (dataService) {
        return new ncVoidFormService(dataService);
    }
}

ncVoidFormService.factory.$inject = [ 'dataService' ];
export default ncVoidFormService;