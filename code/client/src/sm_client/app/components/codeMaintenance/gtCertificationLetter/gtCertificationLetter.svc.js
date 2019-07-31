// LINT_TAG D0D13A22429AE0F78CE60C7DCED83222D3F9CEADB6F0FB2D767F157E5537A321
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