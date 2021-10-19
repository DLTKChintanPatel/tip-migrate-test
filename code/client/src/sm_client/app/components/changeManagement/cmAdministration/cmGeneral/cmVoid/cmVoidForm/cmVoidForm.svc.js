// LINT_TAG 15F4D63B0DD97CE3793EEDDBDB7C60ED341F05B619BB005703C8FB390FF66604
'use strict';
import $log from 'hlog';

class CmVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidCm(params) {
        return this.dataService.voidCm(params).then(result => result.data);
    }

    static factory (dataService) {
        return new CmVoidFormService(dataService);
    }
}

CmVoidFormService.factory.$inject = [ 'dataService' ];
export default CmVoidFormService;