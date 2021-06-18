// LINT_TAG E60E79E9DED49F715E0575E0370E92A9D02B46D953D31C09AC8C50AEA56065DD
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