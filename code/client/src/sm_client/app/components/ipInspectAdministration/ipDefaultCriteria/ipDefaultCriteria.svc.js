// LINT_TAG 55EE9F3F9923A5843B3AA81469B00F13DC7C01E2B3D3DD77AC4135638CE3C0E6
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
