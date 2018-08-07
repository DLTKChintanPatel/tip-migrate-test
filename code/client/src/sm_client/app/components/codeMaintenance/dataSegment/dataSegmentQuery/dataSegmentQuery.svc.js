// LINT_TAG 447633788D557E9BAC781EC72FE238573299F67FED99B95B5F2E0097BF6DE981
'use strict';

class dataSegmentQueryService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    findCustomElement(params) {
        return this.dataService.findCustomElement(params).then(result => result.data);
    }

    getCustomElementByPk(params) {
        return this.dataService.getCustomElementByPk(params).then(result => result.data);
    }

    static factory(dataService) {
        return new dataSegmentQueryService(dataService);
    }
}

dataSegmentQueryService.factory.$inject = ['dataService'];
export default dataSegmentQueryService;
