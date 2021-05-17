// LINT_TAG 92835A104224A40CF275D2AC1447D1EB8E2EA6536D9C252036127726010F474B
'use strict';
import $log from 'hlog';

class fmeVoidFormService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    voidFme(params) {
        return this.dataService.voidFme(params).then(result => result.data);
    }

    static factory (dataService) {
        return new fmeVoidFormService(dataService);
    }
}

fmeVoidFormService.factory.$inject = [ 'dataService' ];
export default fmeVoidFormService;