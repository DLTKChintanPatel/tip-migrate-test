// LINT_TAG 6DC5234E85F14C2320ED7F26C91DD533364C21E792B0576701EA84DDEE6A41BE
'use strict';

class ApqTypeCommentsService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getMemoText(params) {
        return this.dataService.getMemo(params).then(result => result.data);
    }

    static factory(dataService) {
        return new ApqTypeCommentsService(dataService);
    }
}

ApqTypeCommentsService.factory.$inject = [ 'dataService' ];

export default ApqTypeCommentsService;