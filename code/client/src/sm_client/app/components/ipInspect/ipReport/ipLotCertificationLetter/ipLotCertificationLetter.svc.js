// LINT_TAG 8D4F3D3ECF40EFA828CB3654207CE4E4ABA19037B6790196F676974BFBB336CE
'use strict';

class IpLotCertificationLetterService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpRecord(params) {
        return this.dataService.getIpRecord(params).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpLotCertificationLetterService(dataService);
    }
}

IpLotCertificationLetterService.factory.$inject = [ 'dataService' ];
export default IpLotCertificationLetterService;