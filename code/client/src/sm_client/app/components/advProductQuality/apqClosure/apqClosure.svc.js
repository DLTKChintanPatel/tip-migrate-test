// LINT_TAG A78A9A104C42DD763D244751876F0866A69A069DE23C963A5B94BDA3E58D193
'use strict';
import $log from 'hlog';

class APQClosureService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        return new APQClosureService(dataService);
    }
}

APQClosureService.factory.$inject = [ 'dataService' ];
export default APQClosureService;
