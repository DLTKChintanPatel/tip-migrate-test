// LINT_TAG 9C08885B12E67293E5346E9121B82F5C927D5D60A08AA9877758EC778928BC86
'use strict';

class DefaultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    getAqlSampleList(request){
        return this.dataService.getAqlSampleList(request).then(result => result.data);
    }

    static factory(dataService) {
        return new DefaultService(dataService);
    }
}

DefaultService.factory.$inject = ['dataService'];
export default DefaultService;
