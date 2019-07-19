// LINT_TAG EB75C89DAA0440C45D72B87D40D09F7477E4007897240AC3BD9C9E496B0E2E38
'use strict';

class gtCertificationLetterService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    getCalRecord(request) {
        return this.dataService.getCalRecord(request).then(result => result.data);
    }

    static factory (dataService) {
        return new gtCertificationLetterService(dataService);
    }
}

gtCertificationLetterService.factory.$inject = [ 'dataService' ];
export default gtCertificationLetterService;