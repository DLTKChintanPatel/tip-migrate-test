// LINT_TAG C497F62903B5423BC127754DEAA8110F2FBE52E35DBAB57CF3B199E1D7B45B21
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
