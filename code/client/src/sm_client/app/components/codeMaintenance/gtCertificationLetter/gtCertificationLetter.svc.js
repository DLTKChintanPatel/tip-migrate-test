// LINT_TAG E1FBC7889B44A9346E94F066D7BCE64CA6758025F5978E632D322980A8E38D67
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