// LINT_TAG E3D2A31A0A5C27105E26A76260AC2EC28D2A58E9C7850EBA0664B189BC0B9DC6
'use strict';
import $log from 'hlog';

class globalProductParametersCommentService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    static factory(dataService) {
        return new globalProductParametersCommentService(dataService);
    }
}

globalProductParametersCommentService.factory.$inject = ['dataService'];
export default globalProductParametersCommentService;