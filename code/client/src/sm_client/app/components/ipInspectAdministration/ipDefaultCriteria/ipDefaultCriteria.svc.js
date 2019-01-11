// LINT_TAG E5A6F4E9B2A7836D47F675313C0D7FDE7BC236B9529B319A0C7C10DAD261D820
'use strict';

class IpDefaultCriteriaService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getIpDefaultCriteria(request) {
        return this.dataService.getIpDefaultCriteria(request).then(result => result.data);
    }

    getIpCommCritDescriptionListsData() {
        return this.dataService.getIpCommCritDescriptionListsData().then(result => result.data);
    }

    getAqlSampleList(request) {
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    getMemoText(request) {
        return this.dataService.getMemo(request).then(result => result.data);
    }

    static factory(dataService) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new IpDefaultCriteriaService(dataService);
    }
}

IpDefaultCriteriaService.factory.$inject = ['dataService'];
export default IpDefaultCriteriaService;
