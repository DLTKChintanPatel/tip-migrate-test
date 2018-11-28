// LINT_TAG 98C0BB12A627D07E8543D7F32DA85E70CFE122D5A2E8B461062ACB6DBE8C9EE5
'use strict';
import $log from 'hlog';

class ncTypeSetupCommentsService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new ncTypeSetupCommentsService(dataService);
    }
}

ncTypeSetupCommentsService.factory.$inject = ['dataService'];
export default ncTypeSetupCommentsService;